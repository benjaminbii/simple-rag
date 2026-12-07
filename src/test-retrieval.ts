import { documents } from "./rag/documents.js";
import { createEmbedding } from "./rag/embeddings.js";
import { cosineSimilarity } from "./rag/similarity.js";

async function main() {
  const question = "How much does the Pro subscription cost?";

  // Convert the question into an embedding.
  const questionEmbedding = await createEmbedding(question);

  // Generate an embedding for every document.
  const results = await Promise.all(
    documents.map(async (document) => {
      const documentEmbedding = await createEmbedding(document.content);

      const score = cosineSimilarity(questionEmbedding, documentEmbedding);

      return {
        content: document.content,
        score,
      };
    }),
  );

  // Put the most similar documents first.
  results.sort((a, b) => b.score - a.score);

  console.log("\nQuestion:", question);
  console.log("\nMost relevant documents:");

  results.slice(0, 3).forEach((result, index) => {
    console.log(`\n${index + 1}. ${result.content}`);
    console.log(`Similarity score: ${result.score.toFixed(4)}`);
  });
}

main().catch(console.error);
