import { retrieveDocuments } from "./rag/retrieval.js";

async function main() {
    const question = "How much does the Pro subscription cost?";

    const results = await retrieveDocuments(question);

    console.log("\nQuestion:", question);
    console.log("\nMost relevant documents:");

    results.forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.content}`);
        console.log(`Similarity score: ${result.score.toFixed(4)}`);
    });
}

main().catch(console.error);
