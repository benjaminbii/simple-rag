import rateLimit from "express-rate-limit";

/**
 * Limits how frequently visitors can submit questions
 * to the public AI assistant.
 *
 * This helps prevent abuse and control API usage costs.
 */
export const assistantRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many questions.",
    message: "Please try again in 15 minutes.",
  },
});
