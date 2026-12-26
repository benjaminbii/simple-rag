import type { ErrorRequestHandler } from "express";

/**
 * Handles errors raised by routes and Express middleware.
 *
 * Preserves known HTTP error statuses while keeping unexpected
 * server errors generic so internal details aren't exposed.
 */
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error("API Error:", error);

  // Handle malformed JSON requests.
  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({
      error: "Invalid JSON.",
      message: "Please provide a valid JSON request body.",
    });
    return;
  }

  // Preserve HTTP errors raised by middleware, such as oversized requests.
  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500
  ) {
    const status = error.status;

    res.status(status).json({
      error: status === 413 ? "Payload too large." : "Request error.",
      message:
        status === 413
          ? "The request body exceeds the allowed size limit."
          : "The request could not be processed.",
    });
    return;
  }

  // Hide internal details for unexpected server errors.
  res.status(500).json({
    error: "Internal server error.",
    message: "Something went wrong while processing your request.",
  });
};
