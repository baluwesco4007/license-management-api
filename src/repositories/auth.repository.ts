import prisma from "../config/database";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (email: string, passwordHash: string) => {
  return prisma.user.create({
    data: {
      email,
      passwordHash,
    },
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
};

export const createRefreshToken = async (
  userId: number,
  tokenHash: string,
  familyId: string,
  expiresAt: Date,
) => {
  return prisma.refreshToken.create({
    data: {
      userId,
      tokenHash,
      familyId,
      expiresAt,
    },
  });
};

export const findRefreshToken = async (tokenHash: string) => {
  return prisma.refreshToken.findUnique({
    where: {
      tokenHash,
    },
    include: {
      user: true,
    },
  });
};

export const rotateRefreshToken = async (
  tokenHash: string,
  newTokenHash: string,
  newExpiresAt: Date,
) => {
  return prisma.$transaction(async (tx) => {
    const now = new Date();

    const existingToken = await tx.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!existingToken) {
      return { status: "INVALID" as const };
    }

    // A previously revoked token is being reused.
    if (existingToken.revokedAt) {
      await tx.refreshToken.updateMany({
        where: {
          familyId: existingToken.familyId,
          revokedAt: null,
        },
        data: { revokedAt: now },
      });

      return { status: "REUSED" as const };
    }

    if (existingToken.expiresAt <= now) {
      return { status: "EXPIRED" as const };
    }

    // Conditional update prevents two requests from rotating
    // the same token successfully.
    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: existingToken.id,
        revokedAt: null,
        expiresAt: { gt: now },
      },
      data: { revokedAt: now },
    });

    if (revoked.count === 0) {
      await tx.refreshToken.updateMany({
        where: {
          familyId: existingToken.familyId,
          revokedAt: null,
        },
        data: { revokedAt: now },
      });

      return { status: "REUSED" as const };
    }

    await tx.refreshToken.create({
      data: {
        userId: existingToken.userId,
        tokenHash: newTokenHash,
        familyId: existingToken.familyId,
        expiresAt: newExpiresAt,
      },
    });

    return {
      status: "ROTATED" as const,
      user: existingToken.user,
    };
  });
};
