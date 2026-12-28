import { Router } from "express";
import { login, logout, register } from "./auth.controller.js";
import { requireAuth, requireRole } from "./auth.middleware.js";

const router = Router();

// Public login endpoint.
router.post("/login", login);

// Only authenticated administrators can create editor accounts.
router.post("/register", requireAuth, requireRole("admin"), register);

// End the current session.
router.post("/logout", logout);

export default router;
