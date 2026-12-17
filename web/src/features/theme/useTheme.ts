import { useEffect } from 'react';

import { useAppSelector } from '../../app/hooks';


/**
 * Provides access to the current application theme.
 *
 * Keeps the HTML document's dark class and localStorage
 * synchronized with the theme stored in Redux.
 */
export const useTheme = () => {
    // Read the current theme from the Redux store.
    const mode = useAppSelector((state) => state.theme.mode);

    /**
   * Synchronize the selected theme with the browser.
   * This runs whenever the Redux theme value changes.
   */
    useEffect(() => {
        const root = document.documentElement;

        root.classList.toggle('dark', mode === 'dark');

        localStorage.setItem('theme', mode);
    }, [mode]);

    // Return the current theme so components can use it.
    return mode;
}
