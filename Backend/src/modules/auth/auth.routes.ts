import { Router } from "express";
import { login, logout, register, getCurrentUser } from "./auth.controller.js";
import { requireAuth, requireRole } from "./auth.middleware.js";
import { loginRateLimit } from "../../middleware/authRateLimit.js";
import { verifyOrigin } from "../../middleware/verifyOrigin.js";

const router = Router();

// Public login endpoint. Origin validation also helps prevent login CSRF.
router.post("/login", verifyOrigin, loginRateLimit, login);

// Only authenticated administrators can create editor accounts.
router.post(
  "/register",
  verifyOrigin,
  requireAuth,
  requireRole("admin"),
  register,
);

// Return the currently authenticated user's details.
router.get("/me", requireAuth, getCurrentUser);

// End the current session.
router.post("/logout", verifyOrigin, logout);

export default router;
