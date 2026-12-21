import { Link } from "react-router-dom";

import { Container } from "../ui/Container";
import { ArticleCard } from "./ArticleCard";
import { getPopularArticles } from "../../data/articles";
import { Icon } from "../ui/Icon";

/**
 * Homepage popular articles section.
 *
 * Displays selected articles to help visitors quickly
 * discover useful information.
 */
export const PopularArticles = () => {
  const articles = getPopularArticles();

  return (
    <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
      <Container>
        {/* Section heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Knowledge base
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Popular articles
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
              Explore helpful guides and answers that other TensorPass users
              find useful.
            </p>
          </div>

          {/* Link to the complete Help Center */}
          <Link
            to="/help"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            View all articles
            <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>

        {/* Article cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </Container>
    </section>
  );
};
