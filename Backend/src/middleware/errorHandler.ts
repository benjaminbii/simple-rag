import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    console.error("API Error:", error);
    // Handle malformed JSON.
    if (error instanceof SyntaxError && "body" in error) {
        res.status(400).json({
            error: "Invalid JSON.",
            message: "Please provide a valid JSON request body.",
        });
        return;
    }

    // Handle all other unexpected errors.
    res.status(500).json({
        error: "Internal server error.",
        message: "Something went wrong while processing your request.",
    });
}