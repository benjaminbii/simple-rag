import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { authConfig } from "./auth.config.js";
import { pool } from "../../db.js";

/**
 * Defines the identity and permissions stored in an authenticated token.
 */
export interface AuthenticatedUser {
  userId: number;
  role: "admin" | "editor";
}

/**
 * Verifies the JWT and confirms the user still exists.
 *
 * The database is the source of truth for the user's current role.
 * This prevents deleted accounts or outdated JWT permissions
 * from accessing protected endpoints.
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  let decoded: jwt.JwtPayload;

  // First, verify that the session token is valid.
  try {
    const token = req.cookies?.[authConfig.cookieName];

    if (!token || typeof token !== "string") {
      res.status(401).json({
        error: "Authentication required.",
      });
      return;
    }

    const verified = jwt.verify(token, authConfig.jwtSecret);

    if (
      typeof verified !== "object" ||
      verified === null ||
      typeof verified.userId !== "number"
    ) {
      res.status(401).json({
        error: "Invalid authentication token.",
      });
      return;
    }

    decoded = verified;
  } catch {
    res.status(401).json({
      error: "Invalid or expired authentication token.",
    });
    return;
  }

  // Then, confirm the account still exists and retrieve its current role.
  try {
    const result = await pool.query(
      `SELECT id, role
             FROM users
             WHERE id = $1`,
      [decoded.userId],
    );

    const user = result.rows[0];

    if (!user) {
      res.status(401).json({
        error: "User account no longer exists.",
      });
      return;
    }

    res.locals.user = {
      userId: user.id,
      role: user.role,
    } as AuthenticatedUser;

    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Restricts a route to users with one of the specified roles.
 *
 * Run this after requireAuth so the user's identity is available.
 */
export function requireRole(...allowedRoles: AuthenticatedUser["role"][]) {
  return (_req: Request, res: Response, next: NextFunction) => {
    const user = res.locals.user as AuthenticatedUser | undefined;

    if (!user || !allowedRoles.includes(user.role)) {
      res.status(403).json({
        error: "You do not have permission to perform this action.",
      });
      return;
    }

    next();
  };
}
