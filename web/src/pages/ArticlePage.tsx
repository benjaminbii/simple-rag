import { Link, useParams } from "react-router-dom";

import { Container } from "../components/ui/Container";
import { popularArticles } from "../data/articles";

/**
 * Displays the complete content of a selected help article.
 *
 * The article ID comes from the URL and is used to find
 * the matching article in our local article data.
 */
export const ArticlePage = () => {
  // Read the article ID from the current URL.
  const { articleId } = useParams<{ articleId: string }>();

  // Find the article that matches the URL parameter.
  const article = popularArticles.find((item) => item.id === articleId);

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

        {/* Render each article section and its paragraphs. */}
        <div className="space-y-10 py-8">
          {article.content.map((section, index) => (
            <section key={`${article.id}-section-${index}`}>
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

        {/* Give visitors an easy way to browse other help resources. */}
        <div className="border-t border-slate-200 pt-6 dark:border-slate-800">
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
