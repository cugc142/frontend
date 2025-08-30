import jwt, { SignOptions } from "jsonwebtoken";

const secret = process.env.JWT_SECRET || "dev-secret";
const expiresIn = (process.env.JWT_EXPIRES_IN || "8h") as SignOptions["expiresIn"];

export function signToken(payload: object) {
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyToken(token: string) {
  return jwt.verify(token, secret);
}
