import { Link, useParams } from "react-router-dom";

import { Container } from "../components/ui/Container";
import { ArticleCard } from "../components/home/ArticleCard";
import { categories } from "../data/categories";
import { popularArticles } from "../data/articles";

/**
 * Displays all articles belonging to a selected category.
 *
 * The category ID comes from the URL, allowing one page
 * component to handle every category dynamically.
 */
export const CategoryPage = () => {
  // Read the category ID from the current URL.
  const { categoryId } = useParams<{ categoryId: string }>();

  // Find the category associated with the URL parameter.
  const category = categories.find((item) => item.id === categoryId);

  // Filter articles using their category IDs.
  const categoryArticles = popularArticles.filter(
    (article) => article.categoryId === categoryId,
  );

  // Handle invalid category URLs.
  if (!category) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Category not found
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400">
          We couldn't find the category you're looking for.
        </p>

        <Link
          to="/help"
          className="mt-6 inline-flex font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
        >
          Back to Help Center
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        {/* Breadcrumb navigation. */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-slate-500 dark:text-slate-400"
        >
          <Link to="/" className="hover:text-brand-600">
            Home
          </Link>

          <span className="mx-2">/</span>

          <Link to="/help" className="hover:text-brand-600">
            Help Center
          </Link>

          <span className="mx-2">/</span>

          <span className="text-slate-800 dark:text-slate-200">
            {category.title}
          </span>
        </nav>

        {/* Category heading. */}
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {category.title}
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
            {category.description}
          </p>

          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            {categoryArticles.length}{" "}
            {categoryArticles.length === 1 ? "article" : "articles"}
          </p>
        </header>

        {/* Display articles or an empty state. */}
        {categoryArticles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              No articles yet
            </h2>

            <p className="mt-2 text-slate-600 dark:text-slate-400">
              We're working on adding articles to this category.
            </p>
          </div>
        )}
      </div>
    </Container>
  );
};
