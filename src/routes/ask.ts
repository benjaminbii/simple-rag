import { Router } from "express";
import { generateAnswer } from "../rag/answer.js";

const router = Router();

router.post("/", async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || typeof question !== "string") {
            res.status(400).json({
                error: "Please provide a valid question.",
            });
            return;
        }

        const answer = await generateAnswer(question);

        res.json({
            question,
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

