import type { Request, Response, NextFunction } from "express";

/**
 * Checks whether a request comes from an explicitly trusted origin.
 *
 * This protects cookie-authenticated state-changing endpoints
 * against requests initiated by untrusted websites.
 */
export function verifyOrigin(req: Request, res: Response, next: NextFunction) {
  const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const requestOrigin = req.get("Origin");

  if (!requestOrigin || !allowedOrigins.includes(requestOrigin)) {
    res.status(403).json({
      error: "Request origin is not allowed.",
    });
    return;
  }

  next();
}
