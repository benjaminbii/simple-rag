import { Router } from "express";
import { indexArticleHandler, askHelpCenter } from "./assistant.controller.js";

const router = Router();

/**
 * POST /api/v1/assistant/index
 * Generates embeddings for a published article.
 */
router.post("/index", indexArticleHandler);

/**
 * POST /api/v1/assistant/ask
 * Answers visitor questions using Help Center documentation.
 */
router.post("/ask", askHelpCenter);

export default router;
