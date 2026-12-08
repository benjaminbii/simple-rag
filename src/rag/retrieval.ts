import { createEmbedding } from "./embeddings.js";
import { documents } from "./documents.js";
import { cosineSimilarity } from "./similarity.js";

export async function retrieveDocuments(question: string, limit = 3) {
  // 1. Convert the question into an embedding.
  const questionEmbedding = await createEmbedding(question);

  // 2. Generate embeddings and calculate similarity scores.
  const results = await Promise.all(
    documents.map(async (document) => {
      const documentEmbedding = await createEmbedding(document.content);
      const score = cosineSimilarity(questionEmbedding, documentEmbedding);
      return { ...document, score };
    }),
  );

  // 3. Sort from most similar to least similar.
  results.sort((a, b) => b.score - a.score);

  // 4. Return only the requested number of documents.
  return results.slice(0, limit);
}
