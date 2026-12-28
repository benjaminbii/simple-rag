import { Router } from "express";
import { login, logout, register, getCurrentUser } from "./auth.controller.js";
import { requireAuth, requireRole } from "./auth.middleware.js";
import { loginRateLimit } from "../../middleware/authRateLimit.js";

const router = Router();

// Public login endpoint.
router.post("/login", loginRateLimit, login);

// Only authenticated administrators can create editor accounts.
router.post("/register", requireAuth, requireRole("admin"), register);

// End the current session.
router.post("/logout", logout);

// Return the currently authenticated user's details.
router.get("/me", requireAuth, getCurrentUser);

export default router;
