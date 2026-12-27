import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { authConfig } from "./auth.config.js";

/**
 * Defines the identity and permissions stored in an authenticated token.
 */
export interface AuthenticatedUser {
    userId: number;
    role: "admin" | "editor";
}

/**
 * Verifies the JWT cookie and attaches the authenticated user
 * to the request for use by protected controllers.
 */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
    try {
        const token = req.cookies?.[authConfig.cookieName];

        if (!token || typeof token !== "string") {
            res.status(401).json({
                error: "Authentication required.",
            });
            return;
        }

        const decoded = jwt.verify(token, authConfig.jwtSecret);

        if (
            typeof decoded !== "object" ||
            typeof decoded.userId !== "number" ||
            !["admin", "editor"].includes(decoded.role)
        ) {
            res.status(401).json({
                error: "Invalid authentication token.",
            });
            return;
        }

        // Make the authenticated user's identity available to later handlers.
        res.locals.user = decoded as AuthenticatedUser;

        next();
    } catch {
        res.status(401).json({
            error: "Invalid or expired authentication token.",
        });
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
