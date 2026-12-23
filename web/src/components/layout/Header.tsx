import { useState } from "react";
import { Link } from "react-router-dom";

import { Container } from "../ui/Container";
import { ThemeToggle } from "../../features/theme/ThemeToggle";
import { Icon } from "../ui/Icon";
import { cn } from "../../lib/utils";

/**
 * Main application header.
 *
 * Provides responsive navigation across mobile and desktop
 * while keeping branding and theme controls accessible.
 */
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Help Center", href: "/help" },
  ];

  return (
    <header
      className={cn(
        "relative sticky top-0 z-50 border-b border-slate-200/80",
        "bg-white/80 backdrop-blur-xl",
        "dark:border-slate-800 dark:bg-slate-950/80",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-3 sm:h-18">
          {/* Application branding */}
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2"
            aria-label="TensorPass Help Center home"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white shadow-sm">
              T
            </span>

            <span className="truncate text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              TensorPass
              <span className="ml-1.5 hidden font-medium text-slate-500 dark:text-slate-400 sm:inline">
                Help Center
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main navigation" className="hidden sm:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors",
                      "text-slate-600 hover:text-brand-600",
                      "dark:text-slate-300 dark:hover:text-brand-400",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Theme controls and mobile menu button */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="flex size-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:hidden"
            >
              <Icon name={isMenuOpen ? "x" : "menu"} className="size-5" />
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={cn(
              "absolute left-4 right-4 top-full z-50 sm:hidden",
              "rounded-xl border border-slate-200 bg-white p-2 shadow-xl",
              "dark:border-slate-800 dark:bg-slate-900",
            )}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </header>
  );
};
