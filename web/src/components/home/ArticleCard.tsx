import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon";
import type { Article } from "../../data/articles";
import { HighlightText } from "../ui/HighlightText";

/**
 * Displays a single help article preview.
 *
 * Receives article information through props, allowing
 * the same component to render different articles.
 */
interface ArticleCardProps {
  article: Article;

  /** Optional search term used to highlight matching text. */
  highlightQuery?: string;
}

export const ArticleCard = ({
  article,
  highlightQuery = "",
}: ArticleCardProps) => {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-800 dark:hover:shadow-black/20">
      {/* Article category and icon */}
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
          {article.category}
        </span>

        <Icon
          name={article.icon}
          className="size-5 text-slate-400 transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-400"
        />
      </div>

      {/* Article title and description */}
      <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
        <HighlightText text={article.title} query={highlightQuery} />
      </h3>

      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
        <HighlightText text={article.description} query={highlightQuery} />
      </p>

      {/* Reading time and navigation */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {article.readingTime} min read
        </span>

        <Link
          to={article.href}
          aria-label={`Read ${article.title}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
        >
          Read article
          <Icon
            name="arrow-right"
            className="size-4 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
};
