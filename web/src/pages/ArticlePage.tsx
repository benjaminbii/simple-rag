import { Link, useParams } from "react-router-dom";
import { useState } from "react";

import { Container } from "../components/ui/Container";
import { articles } from "../data/articles";

/**
 * Displays the complete content of a selected help article.
 *
 * The article ID comes from the URL and is used to find
 * the matching article in our local article data.
 */
export const ArticlePageContent = () => {
  // Store the visitor's feedback for the current article.
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  // Read the article ID from the current URL.
  const { articleId } = useParams<{ articleId: string }>();

  // Find the article that matches the URL parameter.
  const article = articles.find((item) => item.id === articleId);

  // Display a helpful message if the article does not exist.
  if (!article) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Article not found
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Sorry, we couldn't find the article you're looking for.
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

  /**
   * Find up to three other articles from the same category.
   * Exclude the article currently being viewed.
   */
  const relatedArticles = articles
    .filter(
      (item) =>
        item.categoryId === article.categoryId && item.id !== article.id,
    )
    .slice(0, 3);

  return (
    <Container className="py-12 sm:py-16">
      <article className="mx-auto max-w-3xl">
        {/* Breadcrumb navigation helps visitors return to the Help Center. */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-slate-500 dark:text-slate-400"
        >
          <Link to="/" className="transition-colors hover:text-brand-600">
            Home
          </Link>

          <span className="mx-2">/</span>

          <Link to="/help" className="transition-colors hover:text-brand-600">
            Help Center
          </Link>

          <span className="mx-2">/</span>

          <span className="text-slate-800 dark:text-slate-200">
            {article.title}
          </span>
        </nav>

        {/* Article heading and reading information. */}
        <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
          <p className="mb-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
            {article.category}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">
            {article.description}
          </p>

          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            {article.readingTime} min read
          </p>
        </header>

        {/* Generate a table of contents from the article's section headings. */}
        <div className="grid gap-10 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* Article navigation */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label="Table of contents"
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">
                On this page
              </h2>

              <ul className="space-y-3">
                {article.content.map((section, index) => (
                  <li key={`${article.id}-toc-${index}`}>
                    <a
                      href={`#section-${index}`}
                      className="text-sm leading-6 text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Article content */}
          <div className="min-w-0 space-y-10">
            {article.content.map((section, index) => (
              <section
                key={`${article.id}-section-${index}`}
                id={`section-${index}`}
                className="scroll-mt-28"
              >
                <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={`${article.id}-paragraph-${index}-${paragraphIndex}`}
                      className="leading-8 text-slate-600 dark:text-slate-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        {/* Collect simple feedback about the usefulness of this article. */}
        <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Was this article helpful?
          </h2>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Your feedback helps us improve our Help Center.
          </p>

          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setFeedback("yes")}
              aria-pressed={feedback === "yes"}
              className={`rounded-lg border px-5 py-2 text-sm font-medium transition-colors ${
                feedback === "yes"
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-300 text-slate-700 hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              Yes, helpful
            </button>

            <button
              type="button"
              onClick={() => setFeedback("no")}
              aria-pressed={feedback === "no"}
              className={`rounded-lg border px-5 py-2 text-sm font-medium transition-colors ${
                feedback === "no"
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-300 text-slate-700 hover:bg-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              Not helpful
            </button>
          </div>

          {feedback && (
            <p
              role="status"
              className="mt-4 text-sm text-brand-600 dark:text-brand-400"
            >
              Thank you for your feedback!
            </p>
          )}
        </section>

        {/* Show related articles to help visitors discover more resources. */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Related articles
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  to={relatedArticle.href}
                  className="group rounded-xl border border-slate-200 p-5 transition-colors hover:border-brand-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-brand-700 dark:hover:bg-slate-900"
                >
                  <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                    {relatedArticle.category}
                  </p>

                  <h3 className="mt-2 font-semibold text-slate-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                    {relatedArticle.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {relatedArticle.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Give visitors an easy way to browse other help resources. */}
        <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
          <Link
            to="/help"
            className="font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400"
          >
            ← Back to all articles
          </Link>
        </div>
      </article>
    </Container>
  );
};
/**
 * The key tells React to create a fresh article component
 * whenever the visitor navigates to a different article.
 */
export const ArticlePage = () => {
  const { articleId } = useParams<{ articleId: string }>();

  return <ArticlePageContent key={articleId} />;
};
