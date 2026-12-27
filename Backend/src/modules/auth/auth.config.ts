import "dotenv/config";
import type { Secret, SignOptions } from "jsonwebtoken";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error("JWT_SECRET must be configured with at least 32 characters.");
}

/**
 * Centralizes authentication settings for token creation,
 * verification, and secure cookie management.
 */
export const authConfig = {
  jwtSecret: jwtSecret as Secret,
  expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as SignOptions["expiresIn"],
  cookieName: "help_center_token",
};
