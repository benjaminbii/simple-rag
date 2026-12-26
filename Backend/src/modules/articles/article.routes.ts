import { Router } from "express";
import { listArticles, showArticle } from "./article.controller.js";

const router = Router();

/**
 * GET /api/v1/articles
 * Returns all published articles.
 *
 * GET /api/v1/articles?category=getting-started
 * Filters published articles by category.
 */
router.get("/", listArticles);

/**
 * GET /api/v1/articles/:slug
 * Returns one published article.
 */
router.get("/:slug", showArticle);

export default router;
