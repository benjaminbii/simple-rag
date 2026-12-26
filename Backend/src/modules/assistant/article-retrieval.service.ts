import { pool } from "../../db.js";
import { createEmbedding } from "../../rag/embeddings.js";

/**
 * Searches published Help Center article chunks using cosine similarity.
 *
 * The question is converted into an embedding using the same model
 * used when indexing articles, ensuring compatible vector dimensions.
 */
export async function retrieveArticleChunks(question: string, limit = 4) {
    const normalizedQuestion = question.trim();

    if (!normalizedQuestion) {
        return [];
    }

    const embedding = await createEmbedding(normalizedQuestion);
    const vector = `[${embedding.join(",")}]`;

    const result = await pool.query(
        `SELECT
            ac.content,
            a.title,
            a.slug,
            1 - (ac.embedding <=> $1::vector) AS similarity
         FROM article_chunks ac
         INNER JOIN articles a ON a.id = ac.article_id
         WHERE a.status = 'published'
    AND 1 - (ac.embedding <=> $1::vector) >= 0.45
ORDER BY ac.embedding <=> $1::vector
LIMIT $2`,
        [vector, limit],
    );

    return result.rows;
}
