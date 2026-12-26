import { Router } from "express";
import { listCategories, showCategory } from "./category.controller.js";

const router = Router();

/**
 * GET /api/v1/categories
 * Returns all Help Center categories.
 */
router.get("/", listCategories);

/**
 * GET /api/v1/categories/:slug
 * Returns one category and its published articles.
 */
router.get("/:slug", showCategory);

export default router;
