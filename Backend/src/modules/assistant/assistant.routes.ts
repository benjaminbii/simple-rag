import { Router } from "express";
import { indexArticleHandler, askHelpCenter } from "./assistant.controller.js";
import { requireAuth, requireRole } from "../auth/auth.middleware.js";
import { verifyOrigin } from "../../middleware/verifyOrigin.js";

const router = Router();

/**
 * POST /api/v1/assistant/index
 * Generates embeddings for a published article.
 */
// Only authenticated admins and editors can index articles.
router.post(
    "/index",
    verifyOrigin,
    requireAuth,
    requireRole("admin", "editor"),
    indexArticleHandler,
);

/**
 * POST /api/v1/assistant/ask
 * Answers visitor questions using Help Center documentation.
 */
router.post("/ask", askHelpCenter);

export default router;
