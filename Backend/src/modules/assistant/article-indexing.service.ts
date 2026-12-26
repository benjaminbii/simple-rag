import { pool } from "../../db.js";
import { createEmbedding } from "../../rag/embeddings.js";
import { splitIntoChunks } from "./chunking.js";

/**
 * Generates and stores embeddings for a published article.
 *
 * Existing chunks are replaced so that the database always
 * reflects the latest version of the article.
 */
export async function indexArticle(articleId: number) {
    // Only published articles should be available to the assistant.
    const articleResult = await pool.query(
        `SELECT id, title, content
         FROM articles
         WHERE id = $1 AND status = 'published'`,
        [articleId],
    );

    if (articleResult.rows.length === 0) {
        throw new Error("Published article not found.");
    }

    const article = articleResult.rows[0];

    // Include the title in each chunk to preserve article context.
    const articleText = `${article.title}\n\n${article.content}`;
    const chunks = splitIntoChunks(articleText);

    // Generate embeddings before opening the database transaction.
    const indexedChunks = [];

    for (const [index, content] of chunks.entries()) {
        const embedding = await createEmbedding(content);

        indexedChunks.push({
            index,
            content,
            embedding: `[${embedding.join(",")}]`,
        });
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Remove old chunks before inserting the updated version.
        await client.query("DELETE FROM article_chunks WHERE article_id = $1", [
            articleId,
        ]);

        for (const chunk of indexedChunks) {
            await client.query(
                `INSERT INTO article_chunks (
                    article_id,
                    chunk_index,
                    content,
                    embedding
                )
                VALUES ($1, $2, $3, $4::vector)`,
                [articleId, chunk.index, chunk.content, chunk.embedding],
            );
        }

        await client.query("COMMIT");

        return {
            articleId,
            chunksCreated: indexedChunks.length,
        };
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}
