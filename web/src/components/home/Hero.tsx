import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";

import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

/**
 * Homepage hero section.
 *
 * Introduces the TensorPass Help Center and allows visitors
 * to search for articles before navigating to the Help Center.
 */
export const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  /**
   * Submit the search and navigate to the Help Center.
   * The query parameter allows the Help Center to restore
   * and process the visitor's search automatically.
   */
  const handleSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    navigate(`/help?q=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 dark:bg-slate-950 sm:py-28">
      {/* Decorative background elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-96 -translate-x-1/2 rounded-full bg-brand-100/60 blur-3xl dark:bg-brand-900/20" />
      </div>

      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          {/* Introductory badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
            <span className="size-2 rounded-full bg-brand-500" />
            TensorPass Support
          </span>

          {/* Main heading */}
          <h1 className="mt-7 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            How can we{" "}
            <span className="text-brand-600 dark:text-brand-400">
              help you?
            </span>
          </h1>

          {/* Supporting description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            Find answers, explore helpful guides, and learn everything you need
            to get the most out of TensorPass.
          </p>

          {/* Search form */}
          <form onSubmit={handleSearch} className="mx-auto mt-10 max-w-2xl">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg shadow-slate-200/50 transition-shadow focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/10">
              <Icon
                name="search"
                className="ml-2 size-5 shrink-0 text-slate-400"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search for articles, guides, and answers..."
                aria-label="Search the Help Center"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />

              <button
                type="submit"
                disabled={!searchQuery.trim()}
                className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Search
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Popular topics: Getting started, Account, Billing
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
};
