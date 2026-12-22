import { ArticleCard } from "../home/ArticleCard";
import type { Article } from "../../data/articles";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

interface SearchResultsProps {
  /** Articles matching the current search query. */
  articles: Article[];

  /** Search text entered by the visitor. */
  query: string;
  /** Actual search term used for highlighting article text. */
  highlightQuery: string;
}

/**
 * Displays articles matching a search query.
 *
 * Also provides a helpful empty state when no articles match.
 */
export const SearchResults = ({
  articles,
  query,
  highlightQuery,
}: SearchResultsProps) => {
  return (
    <section className="bg-white py-12 dark:bg-slate-950">
      <Container>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Search results
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {articles.length} {articles.length === 1 ? "result" : "results"} for
            {' "'}
            {query}
            {'"'}
          </p>
        </div>

        {articles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                highlightQuery={highlightQuery}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center dark:border-slate-700">
            <Icon name="search" className="mx-auto size-8 text-slate-400" />

            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              No articles found
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try different keywords or check your spelling.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
};
