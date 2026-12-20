import { Container } from "../ui/Container";

/**
 * Homepage hero section.
 *
 * Introduces the TensorPass Help Center and gives visitors
 * a clear starting point for finding answers.
 */
export const Hero = () => {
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

          {/* Search field — functionality will be added later. */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg shadow-slate-200/50 transition-shadow focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="ml-2 size-5 shrink-0 text-slate-400"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>

              <input
                type="search"
                placeholder="Search for articles, guides, and answers..."
                aria-label="Search the Help Center"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />

              <span className="hidden rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400 sm:block">
                Search
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Popular topics: Getting started, Account, Billing
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
