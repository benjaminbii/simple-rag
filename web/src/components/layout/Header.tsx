import { Link } from 'react-router-dom';

import { Container } from '../ui/Container';
import { ThemeToggle } from '../../features/theme/ThemeToggle';
import { cn } from '../../lib/utils';

/**
 * Main application header.
 *
 * Provides consistent branding and primary navigation
 * across the TensorPass Help Center.
 */
export const Header = () => {
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Help Center', href: '/help' },
  ];

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b border-slate-200/80',
        'bg-white/80 backdrop-blur-xl',
        'dark:border-slate-800 dark:bg-slate-950/80',
      )}
    >
      <Container>
        <div className="flex h-18 items-center justify-between">
          {/* Application branding */}
          <Link
            to="/"
            className="flex items-center gap-2.5"
            aria-label="TensorPass Help Center home"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white shadow-sm">
              T
            </span>

            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              TensorPass
              <span className="ml-1.5 font-medium text-slate-500 dark:text-slate-400">
                Help Center
              </span>
            </span>
          </Link>

          {/* Primary navigation */}
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className={cn(
                      'text-sm font-medium transition-colors',
                      'text-slate-600 hover:text-brand-600',
                      'dark:text-slate-300 dark:hover:text-brand-400',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Theme controls */}
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
};
