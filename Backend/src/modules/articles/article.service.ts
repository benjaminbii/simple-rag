import { pool } from "../../db.js";

/**
 * Retrieves published articles.
 *
 * When a category slug is provided, results are limited
 * to articles belonging to that category.
 *
 * Draft articles are never returned by this public service.
 */
export async function getAllArticles(categorySlug?: string) {
  const result = await pool.query(
    `SELECT
            a.id,
            a.title,
            a.slug,
            a.description,
            a.published_at,
            c.name AS category_name,
            c.slug AS category_slug
         FROM articles a
         LEFT JOIN categories c ON c.id = a.category_id
         WHERE a.status = 'published'
            AND ($1::VARCHAR IS NULL OR c.slug = $1)
         ORDER BY a.published_at DESC NULLS LAST`,
    [categorySlug ?? null],
  );

  return result.rows;
}

/**
 * Retrieves one published article by its URL-friendly slug.
 *
 * Includes its category information.
 * Returns null when the article doesn't exist or is still a draft.
 */
export async function getArticleBySlug(slug: string) {
  const result = await pool.query(
    `SELECT
            a.id,
            a.title,
            a.slug,
            a.description,
            a.content,
            a.published_at,
            c.name AS category_name,
            c.slug AS category_slug
         FROM articles a
         LEFT JOIN categories c ON c.id = a.category_id
         WHERE a.slug = $1
            AND a.status = 'published'
         LIMIT 1`,
    [slug],
  );

  return result.rows[0] ?? null;
}
