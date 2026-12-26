import type { Request, Response, NextFunction } from "express";
import { getAllCategories, getCategoryBySlug } from "./category.service.js";

/**
 * Handles requests for all Help Center categories.
 */
export async function listCategories(
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories = await getAllCategories();

    res.status(200).json({
      categories,
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Handles requests for a single category and its published articles.
 */
export async function showCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const slug = req.params.slug;

    // Ensure the route parameter is a single string.
    if (typeof slug !== "string") {
      res.status(400).json({
        error: "Invalid category slug.",
      });
      return;
    }

    const category = await getCategoryBySlug(slug);

    if (!category) {
      res.status(404).json({
        error: "Category not found.",
      });
      return;
    }

    res.status(200).json({
      category,
    });
  } catch (error) {
    next(error);
  }
}
