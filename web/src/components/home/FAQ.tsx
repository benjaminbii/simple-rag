import { useState } from "react";
import { Link } from "react-router-dom";

import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { faqs } from "../../data/faqs";

/**
 * Homepage FAQ section.
 *
 * Allows visitors to expand questions and read answers
 * without navigating away from the homepage.
 */
export const FAQ = () => {
  // Tracks the ID of the currently expanded question.
  // Null means all questions are collapsed.
  const [activeId, setActiveId] = useState<string | null>(null);

  /**
   * Toggles an FAQ item.
   *
   * Clicking an already expanded question collapses it.
   * Opening another question automatically closes the previous one.
   */
  const toggleFAQ = (id: string) => {
    setActiveId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          {/* Section heading */}
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              Common questions
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Frequently asked questions
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
              Find quick answers to some of the most common questions about
              TensorPass.
            </p>
          </div>

          {/* FAQ accordion */}
          <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {faqs.map((faq) => {
              const isOpen = activeId === faq.id;
              const answerId = `faq-answer-${faq.id}`;

              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-semibold text-slate-900 dark:text-white">
                      {faq.question}
                    </span>

                    <Icon
                      name={isOpen ? "minus" : "plus"}
                      className="size-5 shrink-0 text-brand-600 dark:text-brand-400"
                    />
                  </button>

                  {/* Only render the answer while its question is expanded. */}
                  {isOpen && (
                    <div
                      id={answerId}
                      className="mt-4 pr-8 text-sm leading-7 text-slate-600 dark:text-slate-400"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Additional help link */}
          <div className="mt-10 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Still have questions?
            </p>

            <Link
              to="/help"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
            >
              Explore the Help Center
              <Icon name="arrow-right" className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
