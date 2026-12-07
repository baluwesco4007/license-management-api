import jwt from "jsonwebtoken";

interface AccessTokenPayload {
  userId: number;
  role: string;
}

export const generateAccessToken = (payload: AccessTokenPayload) => {
  const secret = process.env.JWT_ACCESS_SECRET;

  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET is not configured");
  }

  return jwt.sign(payload, secret, {
    expiresIn: "15m",
    issuer: "license-management-api",
  });
};
