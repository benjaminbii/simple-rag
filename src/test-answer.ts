import { generateAnswer } from "./rag/answer.js";

async function main() {
    const question = "How much does the Pro subscription cost?";

    console.log("Question:", question);

    const answer = await generateAnswer(question);

    console.log("\nClaude's answer:");
    console.log(answer);
}

main().catch(console.error);