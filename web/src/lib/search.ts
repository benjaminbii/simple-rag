import type { Article } from '../data/articles';

/**
 * Searches articles using a visitor's search query.
 *
 * Matches against the article title, description, and category.
 * The search is case-insensitive and ignores leading/trailing spaces.
 *
 * @param articles - Articles to search through.
 * @param query - Search text entered by the visitor.
 * @returns Articles that match the search query.
 */
export const searchArticles = (
    articles: Article[],
    query: string,
): Article[] => {
    // Remove unnecessary whitespace and normalize the search text.
    const normalizedQuery = query.trim().toLowerCase();

    // Return every article when the search field is empty.
    if (!normalizedQuery) {
        return articles;
    }

    // Keep articles containing the search text in any searchable field.
    return articles.filter((article) => {
        const searchableContent = [
            article.title,
            article.description,
            article.category,
        ];

        return searchableContent.some((content) =>
            content.toLowerCase().includes(normalizedQuery),
        );
    });
};
