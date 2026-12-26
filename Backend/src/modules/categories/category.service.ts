import { pool } from "../../db.js"

/**
 * Retrieves all Help Center categories.
 *
 * The article count includes only published articles so visitors
 * don't see drafts in public category information.
 */
export async function getAllCategories() {
    const result = await pool.query(`
        SELECT
            c.id,
            c.name,
            c.slug,
            c.description,
            COUNT(a.id)::INTEGER AS article_count
        FROM categories c
        LEFT JOIN articles a
            ON a.category_id = c.id
            AND a.status = 'published'
        GROUP BY c.id
        ORDER BY c.name ASC
    `);

    return result.rows;
}

/**
 * Retrieves one category by its URL-friendly slug,
 * together with its published articles.
 *
 * Returns null when the category doesn't exist.
 */
export async function getCategoryBySlug(slug: string) {
    const categoryResult = await pool.query(
        `SELECT id, name, slug, description
         FROM categories
         WHERE slug = $1`,
        [slug],
    );

    if (categoryResult.rows.length === 0) {
        return null;
    }

    const category = categoryResult.rows[0];

    const articlesResult = await pool.query(
        `SELECT
            id,
            title,
            slug,
            description,
            published_at
         FROM articles
         WHERE category_id = $1
            AND status = 'published'
         ORDER BY published_at DESC NULLS LAST`,
        [category.id],
    );

    return {
        ...category,
        articles: articlesResult.rows,
    };
}
