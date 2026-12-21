import { Container } from "../ui/Container";
import { CategoryCard } from "../home/CategoryCard";
import { categories } from "../../data/categories";

/**
 * Displays all available Help Center categories.
 *
 * Reuses the same category data and card component
 * used on the homepage.
 */
export const HelpCategories = () => {
  return (
    <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
      <Container>
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            Explore topics
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Browse help categories
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Choose a category to explore guides, tutorials, and answers related
            to that topic.
          </p>
        </div>

        {/* Reuse the existing category cards. */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              icon={category.icon}
              href={category.href}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
