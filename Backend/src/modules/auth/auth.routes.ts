import { Router } from "express";
import { login, logout } from "./auth.controller.js";

const router = Router();

// Public endpoint for administrator and editor login.
router.post("/login", login);

// Clears the authentication cookie.
router.post("/logout", logout);

export default router;
