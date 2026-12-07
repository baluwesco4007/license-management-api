import bcrypt from "bcrypt";
import { AppError } from "../utils/AppError";
import {
  createRefreshToken,
  createUser,
  findUserByEmail,
} from "../repositories/auth.repository";
import { LoginInput, RegisterInput } from "../validations/auth.validation";
import { generateAccessToken } from "../utils/jwt";
import {
  generateRefreshToken,
  generateTokenFamilyId,
  hashRefreshToken,
} from "../utils/refresh-token";

export const registerUser = async (data: RegisterInput) => {
  const existingUser = await findUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(data.password, 12);

  try {
    return await createUser(data.email, passwordHash);
  } catch (error: any) {
    // Database unique constraint is the final protection
    if (error.code === "P2002") {
      throw new AppError("Email already registered", 409);
    }

    throw error;
  }
};

export const loginUser = async (data: LoginInput) => {
  const user = await findUserByEmail(data.email);

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(
    data.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const accessToken = generateAccessToken({
    userId: user.id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken();
  const tokenHash = hashRefreshToken(refreshToken);
  const familyId = generateTokenFamilyId();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await createRefreshToken(user.id, tokenHash, familyId, expiresAt);

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
};
