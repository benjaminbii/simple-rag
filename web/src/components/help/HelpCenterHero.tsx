import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

interface HelpCenterHeroProps {
  /** Current search query controlled by the parent page. */
  searchQuery: string;

  /** Updates the search query when the visitor types. */
  onSearchChange: (query: string) => void;
}

/**
 * Help Center introduction and search interface.
 *
 * Search state is controlled by the parent page so that
 * results can be displayed in a separate component.
 */
export const HelpCenterHero = ({
  searchQuery,
  onSearchChange,
}: HelpCenterHeroProps) => {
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

          {/* Controlled search input */}
          <div className="mt-9 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-900">
            <Icon
              name="search"
              className="ml-2 size-5 shrink-0 text-slate-400"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search for answers..."
              aria-label="Search Help Center articles"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Icon name="x" className="size-4" />
              </button>
            )}
          </div>

          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Search our guides and documentation to find what you need.
          </p>
        </div>
      </Container>
    </section>
  );
};
