import { rateLimit } from "express-rate-limit";

/**
 * Creates a rate limiter for public AI assistant requests.
 *
 * Keeping this as a factory allows tests to create a fresh
 * limiter without affecting the application's rate-limit state.
 */
export function createAssistantRateLimit() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      error: "Too many questions.",
      message: "Please try again in 15 minutes.",
    },
  });
}

// Shared limiter used by the actual application.
export const assistantRateLimit = createAssistantRateLimit();
