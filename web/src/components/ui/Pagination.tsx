import { Icon } from "./Icon";

/**
 * Defines the information required by the pagination component.
 */
interface PaginationProps {
  /** Currently selected page. */
  currentPage: number;

  /** Total number of available pages. */
  totalPages: number;

  /** Callback fired when a visitor selects another page. */
  onPageChange: (page: number) => void;
}

/**
 * Reusable pagination controls.
 *
 * Allows visitors to move between pages without displaying
 * every available item at once.
 */
export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  // There is no need to display pagination for a single page.
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous page button. */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="
          inline-flex items-center gap-2 rounded-xl border
          border-slate-200 bg-white px-4 py-2 text-sm font-medium
          text-slate-700 transition-colors hover:bg-slate-100
          disabled:cursor-not-allowed disabled:opacity-40
          dark:border-slate-700 dark:bg-slate-900
          dark:text-slate-200 dark:hover:bg-slate-800
        "
      >
        <Icon name="arrow-left" className="size-4" />
        Previous
      </button>

      {/* Page number buttons. */}
      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        const isActive = page === currentPage;

        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-label={`Go to page ${page}`}
            aria-current={isActive ? "page" : undefined}
            className={`
              inline-flex size-10 items-center justify-center
              rounded-xl border text-sm font-semibold transition-colors
              ${
                isActive
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }
            `}
          >
            {page}
          </button>
        );
      })}

      {/* Next page button. */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="
          inline-flex items-center gap-2 rounded-xl border
          border-slate-200 bg-white px-4 py-2 text-sm font-medium
          text-slate-700 transition-colors hover:bg-slate-100
          disabled:cursor-not-allowed disabled:opacity-40
          dark:border-slate-700 dark:bg-slate-900
          dark:text-slate-200 dark:hover:bg-slate-800
        "
      >
        Next
        <Icon name="arrow-right" className="size-4" />
      </button>
    </nav>
  );
};
