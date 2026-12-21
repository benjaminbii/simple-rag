import { useState } from "react";
import { HelpCategories } from "../components/help/HelpCategories";
import { HelpCenterHero } from "../components/help/HelpCenterHero";
import { SearchResults } from "../components/help/SearchResults";
import { popularArticles } from "../data/articles";
import { searchArticles } from "../lib/search";

/**
 * Main Help Center page.
 *
 * Manages search state and decides whether to display
 * the category browser or matching search results.
 */
export const HelpCenterPage = () => {
  // Stores the search text entered by the visitor.
  const [searchQuery, setSearchQuery] = useState("");

  // Derive matching articles whenever the query changes.
  const filteredArticles = searchArticles(popularArticles, searchQuery);

  // Only display search results when the visitor enters a query.
  const isSearching = searchQuery.trim().length > 0;

  return (
    <>
      <HelpCenterHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {isSearching ? (
        <SearchResults articles={filteredArticles} query={searchQuery.trim()} />
      ) : (
        <HelpCategories />
      )}
    </>
  );
};
