
import { pool } from "../db.js";
import { documents } from "./documents.js";
import { createEmbedding } from "./embeddings.js";

export async function ingestDocuments() {
  try {
    for (const document of documents) {
      // 1. Convert the document text into a 384-dimensional vector.
      const embedding = await createEmbedding(document.content);

      // 2. Save the document and its embedding in PostgreSQL.
      await pool.query(
        `INSERT INTO documents (id, content, embedding)
         VALUES ($1, $2, $3::vector)
         ON CONFLICT (id)
         DO UPDATE SET
           content = EXCLUDED.content,
           embedding = EXCLUDED.embedding`,
        [
          document.id,
          document.content,
          JSON.stringify(embedding),
        ],
      );

      console.log(`Saved document ${document.id}`);
    }

    console.log("Document ingestion completed!");
  } catch (error) {
    console.error("Document ingestion failed:", error);
    throw error;
  }
}
