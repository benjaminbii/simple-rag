import { categories } from "../../data/categories";
import { Container } from "../ui/Container";

/**
 * Props required by the category filter.
 */
interface CategoryFilterProps {
  /** ID of the currently selected category. */
  selectedCategory: string;

  /** Updates the selected category. */
  onCategoryChange: (categoryId: string) => void;
}

/**
 * Category filter for the Help Center.
 *
 * Allows visitors to narrow articles by selecting a topic.
 * The parent page manages the selected category state.
 */
export const CategoryFilter = ({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <section className="border-b border-slate-200 bg-white py-6 dark:border-slate-800 dark:bg-slate-950">
      <Container>
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Filter by category
          </h2>

          <div className="category-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-2">
            {/* The All button removes the category filter. */}
            <button
              type="button"
              onClick={() => onCategoryChange("all")}
              aria-pressed={selectedCategory === "all"}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-brand-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-brand-400"
              }`}
            >
              All topics
            </button>

            {/* Generate a filter button for every available category. */}
            {categories.map((category) => {
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-brand-600 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-brand-400"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
