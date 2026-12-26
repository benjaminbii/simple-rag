import type { Request, Response, NextFunction } from "express";
import { getAllArticles, getArticleBySlug } from "./article.service.js";

/**
 * Returns published articles.
 *
 * Supports an optional category query parameter:
 * GET /api/v1/articles?category=getting-started
 */
export async function listArticles(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const category = req.query.category;

    // Only accept a single category slug.
    if (category !== undefined && typeof category !== "string") {
      res.status(400).json({
        error: "Invalid category parameter.",
      });
      return;
    }

    const articles = await getAllArticles(category);

    res.status(200).json({
      articles,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Returns one published article using its slug.
 */
export async function showArticle(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const slug = req.params.slug;

    if (typeof slug !== "string") {
      res.status(400).json({
        error: "Invalid article slug.",
      });
      return;
    }

    const article = await getArticleBySlug(slug);

    if (!article) {
      res.status(404).json({
        error: "Article not found.",
      });
      return;
    }

    res.status(200).json({
      article,
    });
  } catch (error) {
    next(error);
  }
}
