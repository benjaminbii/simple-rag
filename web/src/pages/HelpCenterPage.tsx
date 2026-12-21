import { useSearchParams } from "react-router-dom";

import { CategoryFilter } from "../components/help/CategoryFilter";
import { HelpCategories } from "../components/help/HelpCategories";
import { HelpCenterHero } from "../components/help/HelpCenterHero";
import { SearchResults } from "../components/help/SearchResults";
import { categories } from "../data/categories";
import { popularArticles } from "../data/articles";
import { searchArticles } from "../lib/search";

/**
 * Main Help Center page.
 *
 * Search queries are synchronized with the URL so visitors
 * can share search results and retain them after refreshing.
 * Category filtering remains local to this page.
 */
export const HelpCenterPage = () => {
  // Read and update search parameters in the current URL.
  const [searchParams, setSearchParams] = useSearchParams();

  // Get the initial search query from the URL.
  const searchQuery = searchParams.get("q") ?? "";

  // Read the selected category from the URL.
  // Default to "all" when no category parameter exists.
  const selectedCategory = searchParams.get("category") ?? "all";

  /**
   * Update the URL whenever the visitor changes the search query.
   * Using replace prevents every typed character from creating
   * a separate browser history entry.
   */
  /**
/**
 * Updates the search query while preserving other URL parameters.
 */
  const handleSearchChange = (query: string) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (query.trim()) {
          nextParams.set("q", query);
        } else {
          nextParams.delete("q");
        }

        return nextParams;
      },
      { replace: true },
    );
  };

  /**
   * Updates the selected category while preserving the search query.
   */
  const handleCategoryChange = (categoryId: string) => {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (categoryId === "all") {
          nextParams.delete("category");
        } else {
          nextParams.set("category", categoryId);
        }

        return nextParams;
      },
      { replace: true },
    );
  };
  // Search articles using the query stored in the URL.
  const searchedArticles = searchArticles(popularArticles, searchQuery);

  // Apply the selected category filter after searching.
  const filteredArticles =
    selectedCategory === "all"
      ? searchedArticles
      : searchedArticles.filter(
          (article) => article.categoryId === selectedCategory,
        );

  const isFiltering =
    searchQuery.trim().length > 0 || selectedCategory !== "all";

  const selectedCategoryTitle = categories.find(
    (category) => category.id === selectedCategory,
  )?.title;

  const resultsQuery =
    searchQuery.trim() || selectedCategoryTitle || "all articles";

  return (
    <>
      <HelpCenterHero
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      {isFiltering ? (
        <SearchResults articles={filteredArticles} query={resultsQuery} />
      ) : (
        <HelpCategories />
      )}
    </>
  );
};
