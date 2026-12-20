import { Link } from "react-router-dom";

import { Icon, type IconName } from "../ui/Icon";

/**
 * Defines the information required to display a help category.
 */
interface CategoryCardProps {
  /** Category title displayed to the visitor. */
  title: string;

  /** Short explanation of what the category covers. */
  description: string;

  /** Icon representing the category. */
  icon: IconName;

  /** URL to the category's page. */
  href: string;
}

/**
 * Reusable help category card.
 *
 * Each card provides a visual entry point into a section
 * of the Help Center.
 */
export const CategoryCard = ({
  title,
  description,
  icon,
  href,
}: CategoryCardProps) => {
  return (
    <Link
      to={href}
      className="
        group rounded-2xl border border-slate-200 bg-white p-6
        transition-all duration-200 hover:-translate-y-1
        hover:border-brand-200 hover:shadow-lg hover:shadow-slate-200/50
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-brand-600
        dark:border-slate-800 dark:bg-slate-900
        dark:hover:border-brand-800 dark:hover:shadow-black/20
      "
    >
      {/* Category icon */}
      <div className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100 dark:bg-brand-950 dark:text-brand-400 dark:group-hover:bg-brand-900">
        <Icon name={icon} className="size-6" />
      </div>

      {/* Category information */}
      <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {description}
      </p>

      {/* Navigation indicator */}
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors group-hover:text-brand-700 dark:text-brand-400 dark:group-hover:text-brand-300">
        Explore articles
        <Icon
          name="arrow-right"
          className="size-4 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
};
