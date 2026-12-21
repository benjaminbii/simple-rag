import { Link } from "react-router-dom";

import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

/**
 * Final call-to-action section.
 *
 * Encourages visitors to explore the Help Center
 * or find additional support.
 */
export const FinalCTA = () => {
  return (
    <section className="bg-white py-20 dark:bg-slate-950 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-16 text-center shadow-xl shadow-brand-600/10 sm:px-12 sm:py-20">
          {/* Decorative background elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -right-20 -top-32 size-80 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -left-20 size-96 rounded-full border border-white/10" />
            <div className="absolute right-1/4 top-0 size-48 rounded-full bg-white/5 blur-3xl" />
          </div>

          {/* CTA content */}
          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white">
              We're here to help
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Still have questions?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-brand-100 sm:text-lg">
              Explore our Help Center to find more answers, detailed guides, and
              useful resources to help you get the most out of TensorPass.
            </p>

            {/* Primary action */}
            <div className="mt-9 flex justify-center">
              <Link
                to="/help"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-700 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore Help Center
                <Icon name="arrow-right" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
