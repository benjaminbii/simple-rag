import { createEmbedding } from "./embeddings.js";
import { pool } from "../db.js";

export async function retrieveDocuments(question: string, limit = 3, threshold = 0.5) {
  // 1. Convert the question into an embedding.
  const questionEmbedding = await createEmbedding(question);

  // // 2. Generate embeddings and calculate similarity scores.
  // const results = await Promise.all(
  //   documents.map(async (document) => {
  //     const documentEmbedding = await createEmbedding(document.content);
  //     const score = cosineSimilarity(questionEmbedding, documentEmbedding);
  //     return { ...document, score };
  //   }),
  // );

  // 2. Ask PostgreSQL to find the most similar documents.
  const result = await pool.query(
    `SELECT
       id,
       content,
       1 - (embedding <=> $1::vector) AS score
     FROM documents
     WHERE 1 - (embedding <=> $1::vector) >= $3
     ORDER BY embedding <=> $1::vector
     LIMIT $2`,
    [JSON.stringify(questionEmbedding), limit, threshold],
  );
  // 3. Return the matching documents.
  return result.rows;

  // // 3. Sort from most similar to least similar.
  // results.sort((a, b) => b.score - a.score);

  // 4. Return only the requested number of documents.
  // return results.slice(0, limit);
}
