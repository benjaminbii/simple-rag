import type { Article } from '../data/articles';

/**
 * Searches articles using a visitor's search query.
 *
 * Matches against:
 * - Article title
 * - Article description
 * - Category name
 * - Article section headings
 * - Full article paragraphs
 *
 * Search is case-insensitive and ignores leading/trailing spaces.
 *
 * @param articles - Articles to search through.
 * @param query - Search text entered by the visitor.
 * @returns Articles that match the search query.
 */
export const searchArticles = (
    articles: Article[],
    query: string,  
): Article[] => {
    const normalizedQuery = query.trim().toLowerCase();

    // Return all articles when the search field is empty.
    if (!normalizedQuery) {
        return articles;
    }

    return articles.filter((article) => {
        // Collect the main information used when searching an article.
        const searchableContent = [
            article.title,
            article.description,
            article.category,
            ...article.content.flatMap((section) => [
                section.heading,
                ...section.paragraphs,
            ]),
        ];

        // Keep the article if any of its content matches the query.
        return searchableContent.some((content) =>
            content.toLowerCase().includes(normalizedQuery),
        );
    });
};
