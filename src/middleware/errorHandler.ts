import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next,
) => {
    console.error("API Error:", error);

    res.status(500).json({
        error: "Internal server error.",
        message: "Something went wrong while processing your request.",
    });
}