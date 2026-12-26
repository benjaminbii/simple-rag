import type { Request, Response, NextFunction } from "express";
import { indexArticle } from "./article-indexing.service.js";

/**
 * Manually indexes a published article.
 *
 * This endpoint is intended for development and administrative
 * workflows. We'll protect it with authentication later.
 */
export async function indexArticleHandler(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    try {
        const { articleId } = req.body;

        if (
            typeof articleId !== "number" ||
            !Number.isInteger(articleId) ||
            articleId <= 0
        ) {
            res.status(400).json({
                error: "A valid article ID is required.",
            });
            return;
        }

        const result = await indexArticle(articleId);

        res.status(200).json({
            message: "Article indexed successfully.",
            ...result,
        });
    } catch (error) {
        next(error);
    }
}
