import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { CategoryFilter } from "../components/help/CategoryFilter";
import { HelpCategories } from "../components/help/HelpCategories";
import { HelpCenterHero } from "../components/help/HelpCenterHero";
import { SearchResults } from "../components/help/SearchResults";
import { categories } from "../data/categories";
import { articles } from "../data/articles";
import { searchArticles } from "../lib/search";
import { useDebounce } from "../hooks/useDebounce";
import { paginate, getTotalPages } from "../lib/pagination";
import { Pagination } from "../components/ui/Pagination";

/**
 * Main Help Center page.
 *
 * The URL stores committed search and category filters.
 * Local state keeps the search input responsive while typing.
 */
export const HelpCenterPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read the committed search query and category from the URL.
  const urlQuery = searchParams.get("q") ?? "";
  const selectedCategory = searchParams.get("category") ?? "all";

  // Store the visitor's current input independently of the URL.
  const [searchInput, setSearchInput] = useState(urlQuery);

  // Delay committing the input until typing stops.
  const debouncedSearch = useDebounce(searchInput, 300);

  // Number of articles displayed on each page.
  const PAGE_SIZE = 6;

  /**
   * Store the selected page together with the filters
   * that were active when that page was selected.
   */
  const [paginationState, setPaginationState] = useState({
    filterKey: "",
    page: 1,
  });

  // Identify the current search and category combination.
  const filterKey = `${debouncedSearch}|${selectedCategory}`;

  // Automatically use page 1 whenever the filters change.
  const currentPage =
    paginationState.filterKey === filterKey ? paginationState.page : 1;

  /**
   * Update the page while keeping track of the active filters.
   */
  const handlePageChange = (page: number) => {
    setPaginationState({
      filterKey,
      page,
    });
  };

  /**
   * Update the URL after the visitor stops typing.
   * Preserve the selected category while updating the query.
   */
  useEffect(() => {
    if (debouncedSearch === urlQuery) return;

    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);

        if (debouncedSearch.trim()) {
          nextParams.set("q", debouncedSearch);
        } else {
          nextParams.delete("q");
        }

        return nextParams;
      },
      { replace: true },
    );
  }, [debouncedSearch, urlQuery, setSearchParams]);

  /**
   * Update the category without removing the current search query.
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

  // Search using the debounced input.
  const searchedArticles = searchArticles(articles, debouncedSearch);

  // Apply category filtering after searching.
  const filteredArticles =
    selectedCategory === "all"
      ? searchedArticles
      : searchedArticles.filter(
          (article) => article.categoryId === selectedCategory,
        );

  // Calculate how many pages are needed for the filtered articles.
  const totalPages = getTotalPages(filteredArticles.length, PAGE_SIZE);

  // Get only the articles belonging to the current page.
  const paginatedArticles = paginate(filteredArticles, currentPage, PAGE_SIZE);

  /**
   * Return to the first page whenever search results or
   * the selected category changes.
   */
  const isFiltering =
    debouncedSearch.trim().length > 0 || selectedCategory !== "all";

  const selectedCategoryTitle = categories.find(
    (category) => category.id === selectedCategory,
  )?.title;

  const resultsQuery =
    debouncedSearch.trim() || selectedCategoryTitle || "all articles";

  return (
    <>
      <HelpCenterHero
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      {isFiltering ? (
        <>
          <SearchResults
            articles={paginatedArticles}
            query={resultsQuery}
            highlightQuery={debouncedSearch}
          />

          <div className="pb-12">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      ) : (
        <HelpCategories />
      )}
    </>
  );
};
