import { generateAnswer } from "./rag/answer.js";

async function main() {
    const question = "Does DevFlow offer a lifetime subscription?";

    console.log("Question:", question);

    const answer = await generateAnswer(question);

    console.log("\nClaude's answer:");
    console.log(answer);
}

main().catch(console.error);