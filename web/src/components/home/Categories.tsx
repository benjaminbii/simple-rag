import { CategoryCard } from "./CategoryCard";

/**
 * Help categories displayed on the homepage.
 *
 * Keeping category content in an array makes it easy
 * to add, remove, or update categories without changing
 * the card component.
 */
const categories = [
  {
    title: "Getting Started",
    description: "Learn the basics and get up and running with TensorPass.",
    icon: "book-open",
    href: "/help/getting-started",
  },
  {
    title: "Account Management",
    description: "Manage your account, profile, and personal settings.",
    icon: "user-round",
    href: "/help/account",
  },
  {
    title: "Billing & Payments",
    description:
      "Find information about subscriptions, invoices, and payments.",
    icon: "credit-card",
    href: "/help/billing",
  },
  {
    title: "Security & Privacy",
    description: "Learn how we protect your account and personal information.",
    icon: "shield-check",
    href: "/help/security",
  },
] as const;

/**
 * Homepage categories section.
 *
 * Displays the available help topics in a responsive grid.
 */
export const Categories = () => {
  return (
    <section className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Browse by topic
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            What can we help you with?
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
            Explore our help categories to find guides, answers, and useful
            information.
          </p>
        </div>

        {/* Category cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.href}
              {...category}
              icon={category.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
