import { useState } from "react";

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
 * Manages search and category-filter state, then displays
 * articles matching the visitor's selected criteria.
 */
export const HelpCenterPage = () => {
  // Stores the search text entered by the visitor.
  const [searchQuery, setSearchQuery] = useState("");

  // Stores the selected category. "all" means no category filter.
  const [selectedCategory, setSelectedCategory] = useState("all");

  // First, find articles matching the search query.
  const searchedArticles = searchArticles(popularArticles, searchQuery);

  // Then, narrow those results to the selected category.
  const filteredArticles =
    selectedCategory === "all"
      ? searchedArticles
      : searchedArticles.filter(
          (article) =>
            article.category ===
            categories.find((category) => category.id === selectedCategory)
              ?.title,
        );

  // Show results when the visitor searches or selects a category.
  const isFiltering =
    searchQuery.trim().length > 0 || selectedCategory !== "all";

  // Use the selected category title when filtering without search text.
  const selectedCategoryTitle = categories.find(
    (category) => category.id === selectedCategory,
  )?.title;

  const resultsQuery =
    searchQuery.trim() || selectedCategoryTitle || "all articles";

  return (
    <>
      <HelpCenterHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {isFiltering ? (
        <SearchResults articles={filteredArticles} query={resultsQuery} />
      ) : (
        <HelpCategories />
      )}
    </>
  );
};
