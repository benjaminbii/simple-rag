import type { Request, Response, NextFunction } from "express";
import { loginUser, registerUser, getUserById } from "./auth.service.js";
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

/**
 * Creates an editor account.
 *
 * This endpoint must be protected by admin-only middleware.
 */
export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 150 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      email.length > 255 ||
      typeof password !== "string" ||
      password.length < 12 ||
      password.length > 128
    ) {
      res.status(400).json({
        error: "Invalid registration details.",
        message:
          "Provide a valid name, email address and password between 12 and 128 characters.",
      });
      return;
    }

    const user = await registerUser(name, email, password);

    if (!user) {
      res.status(409).json({
        error: "An account with this email already exists.",
      });
      return;
    }

    res.status(201).json({
      message: "Editor account created successfully.",
      user,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Returns the currently authenticated user's latest profile.
 *
 * The requireAuth middleware verifies the session before
 * this controller is reached.
 */
export async function getCurrentUser(_req: Request, res: Response) {
  const user = res.locals.user as {
    userId: number;
    role: "admin" | "editor";
  };

  const currentUser = await getUserById(user.userId);

  // The account may have been deleted after the JWT was issued.
  if (!currentUser) {
    res.status(401).json({
      error: "User account no longer exists.",
    });
    return;
  }

  res.status(200).json({
    user: currentUser,
  });
}
