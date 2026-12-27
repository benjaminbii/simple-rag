import type { Request, Response, NextFunction } from "express";
import { loginUser } from "./auth.service.js";
import { authConfig } from "./auth.config.js";

/**
 * Authenticates an administrator or editor.
 *
 * The JWT is stored in an HTTP-only cookie so frontend JavaScript
 * cannot directly access the authentication token.
 */
export async function login(req: Request, res: Response, next: NextFunction) {
    try {
        const { email, password } = req.body;

        // Validate credentials before querying the database.
        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            res.status(400).json({
                error: "Email and password are required.",
            });
            return;
        }

        const result = await loginUser(email, password);

        if (!result) {
            res.status(401).json({
                error: "Invalid email or password.",
            });
            return;
        }

        // Store the token in a cookie inaccessible to browser JavaScript.
        res.cookie(authConfig.cookieName, result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            message: "Login successful.",
            user: result.user,
        });
    } catch (error) {
        next(error);
    }
}

/**
 * Ends the current administrator session by clearing the JWT cookie.
 */
export function logout(_req: Request, res: Response) {
    res.clearCookie(authConfig.cookieName, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });

    res.status(200).json({
        message: "Logout successful.",
    });
}
