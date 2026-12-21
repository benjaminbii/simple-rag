import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

/**
 * Help Center introduction.
 *
 * Provides a dedicated search area for visitors browsing
 * the knowledge base.
 */
export const HelpCenterHero = () => {
  return (
    <section className="bg-slate-50 py-16 dark:bg-slate-950 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {/* Breadcrumb navigation */}
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span>Home</span>
            <Icon name="arrow-right" className="size-3" />
            <span className="font-medium text-brand-600 dark:text-brand-400">
              Help Center
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Help Center
          </h1>

          <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-lg">
            Find answers, discover helpful resources, and get the support you
            need.
          </p>

          {/* Search interface — functionality will be implemented next. */}
          <div className="mt-9 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-900">
            <Icon
              name="search"
              className="ml-2 size-5 shrink-0 text-slate-400"
            />

            <input
              type="search"
              placeholder="Search for answers..."
              aria-label="Search Help Center articles"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />

            <button
              type="button"
              className="hidden rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:block"
            >
              Search
            </button>
          </div>

          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Search our guides and documentation to find what you need.
          </p>
        </div>
      </Container>
    </section>
  );
};
