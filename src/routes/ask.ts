import { Router } from "express";
import { generateAnswer } from "../rag/answer.js";

const router = Router();

router.post("/", async (req, res) => {
    try {
        const { question } = req.body;

        const MAX_QUESTION_LENGTH = 500; // Define a maximum length for the question.


        // 1. Make sure the question is a string.
        if (typeof question !== "string") {
            res.status(400).json({
                error: "Question must be a string.",
            });
            return;
        }

        // 2. Remove whitespace from the beginning and end.
        const trimmedQuestion = question.trim();

        // 3. Reject empty strings, including strings containing only spaces.
        if (!trimmedQuestion) {
            res.status(400).json({
                error: "Question cannot be empty.",
            });
            return;
        }

        // 4. Reject questions that are too long.
        if (trimmedQuestion.length > MAX_QUESTION_LENGTH) {
            res.status(400).json({
                error: `Question cannot exceed ${MAX_QUESTION_LENGTH} characters.`,
            });
            return;
        }



        const answer = await generateAnswer(trimmedQuestion);

        res.json({
            question: trimmedQuestion,
            answer,
        });
    } catch (error) {
        console.error("Error generating answer:", error);

        res.status(500).json({
            error: "Something went wrong while generating your answer.",
        });
    }
});

export default router;

