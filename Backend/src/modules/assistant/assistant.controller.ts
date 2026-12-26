import type { Request, Response, NextFunction } from "express";
import { indexArticle } from "./article-indexing.service.js";
import { generateHelpCenterAnswer } from "./assistant.service.js";
import type { ConversationMessage } from "./assistant.types.js";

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

/**
 * Handles visitor questions sent to the Help Center assistant.
 *
 * Returns an AI-generated answer together with the articles
 * used to support that answer.
 */
export async function askHelpCenter(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { question, conversationHistory = [] } = req.body;

    // Validate the visitor's question before calling the AI.
    if (typeof question !== "string" || !question.trim()) {
      res.status(400).json({
        error: "A valid question is required.",
      });
      return;
    }

    // Validate conversation history before passing it to Claude.
    const isValidHistory =
      Array.isArray(conversationHistory) &&
      conversationHistory.length <= 10 &&
      conversationHistory.every(
        (message): message is ConversationMessage =>
          message !== null &&
          typeof message === "object" &&
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim().length > 0 &&
          message.content.length <= 4000,
      );

    if (!isValidHistory) {
      res.status(400).json({
        error: "Invalid conversation history. Maximum 10 messages, with each message containing 1–4000 characters and a valid role.",
      });
      return;
    }

    const result = await generateHelpCenterAnswer(
      question.trim(),
      conversationHistory.slice(-10),
    );

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
