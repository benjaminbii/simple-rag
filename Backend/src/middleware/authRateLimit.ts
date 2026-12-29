import { rateLimit } from "express-rate-limit";

/**
 * Limits repeated login attempts from the same IP address.
 *
 * This helps reduce brute-force password attacks.
 */
export const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many login attempts.",
    message: "Please try again in 15 minutes.",
  },
});
