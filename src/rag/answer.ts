import { anthropic } from "../config.js";
import { retrieveDocuments } from "./retrieval.js";

export async function generateAnswer(question: string) {
    // 1. Find relevant documents.
    const relevantDocuments = await retrieveDocuments(question);

    // 2. Turn the documents into context for Claude.
    const context = relevantDocuments
        .map((document) => document.content)
        .join("\n");

    // 3. Ask Claude to answer using the retrieved context.
    const response = await anthropic.messages.create({
        model: "claude-sonnet-5-5",
        max_tokens: 300,
        system: `You are a helpful DevFlow assistant.
Answer questions using only the provided context.
If the context does not contain the answer, say you don't have enough information.
Do not invent facts.`,
        messages: [
            {
                role: "user",
                content: `Context:
${context}

Question:
${question}`,
            },
        ],
    });

    // 4. Extract Claude's text response.
    const answerBlock = response.content.find(
        (block) => block.type === "text",
    );

    return answerBlock?.text ?? "I couldn't generate an answer.";
}