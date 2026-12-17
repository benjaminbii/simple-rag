
import { useAppDispatch } from '../../app/hooks';
import { Icon } from '../../components/ui/Icon';
import { toggleTheme } from './themeSlice';
import { useTheme } from './useTheme';

/**
 * Allows users to switch between light and dark mode.
 *
 * The current theme is managed by Redux, while useTheme
 * synchronizes the selected mode with the browser.
 */
export const ThemeToggle = () => {
  const dispatch = useAppDispatch();
  const mode = useTheme();

  // Describes the theme that will be activated after clicking.
  const nextTheme = mode === 'light' ? 'dark' : 'light';

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleTheme())}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="
        inline-flex size-10 items-center justify-center
        rounded-xl border border-slate-200
        bg-white text-slate-700 shadow-sm
        transition-colors hover:bg-slate-100
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-brand-600
        dark:border-slate-700 dark:bg-slate-900
        dark:text-slate-200 dark:hover:bg-slate-800
      "
    >
      <Icon name={mode === 'light' ? 'moon' : 'sun'} />
    </button>
  );
};

