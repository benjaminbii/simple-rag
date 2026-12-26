import { Router } from "express";
import { indexArticleHandler } from "./assistant.controller.js";

const router = Router();

/**
 * POST /api/v1/assistant/index
 * Generates and stores embeddings for a published article.
 */
router.post("/index", indexArticleHandler);

export default router;
