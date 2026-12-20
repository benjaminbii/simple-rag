import { Link } from "react-router-dom";

import { Container } from "../ui/Container";
import { cn } from "../../lib/utils";

/**
 * Main application footer.
 *
 * Provides secondary navigation, product branding,
 * and copyright information across public pages.
 */
export const Footer = () => {
  const footerLinks = [
    { label: "Home", href: "/" },
    { label: "Help Center", href: "/help" },
  ];

  return (
    <footer
      className={cn(
        "border-t border-slate-200 bg-white",
        "dark:border-slate-800 dark:bg-slate-950",
      )}
    >
      <Container>
        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand and description */}
          <div>
            <Link
              to="/"
              className="text-base font-bold tracking-tight text-slate-900 dark:text-white"
            >
              TensorPass
            </Link>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              We're here to help you get the most out of TensorPass.
            </p>
          </div>

          {/* Secondary navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-200 py-5 dark:border-slate-800">
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
            © {new Date().getFullYear()} TensorPass. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};
