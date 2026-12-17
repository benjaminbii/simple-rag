import { createSlice, type PayloadAction } from '@reduxjs/toolkit';


/**
 * Defines the available themes in the application.
 * Using a union type prevents invalid theme values.
 */
export type Theme = 'light' | 'dark';

/**
 * Describes the shape of the theme feature's Redux state.
 */

interface ThemeState {
    mode: Theme;
}

/**
 * Reads the previously selected theme from localStorage.
 * Falls back to light mode when no valid preference exists.
 */

const getInitialTheme = (): Theme => {
    const savedTheme = localStorage.getItem('theme');

    return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
};

/**
 * Initial state for the theme feature.
 */

const initialState: ThemeState = {
    mode: getInitialTheme(),
};

/**
 * Theme slice manages actions and state related to
 * the application's light and dark appearance.
 */
const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        /**
    * Updates the selected theme.
    * The new theme is supplied through the action payload.
    */
        setTheme: (state, action: PayloadAction<Theme>) => {
            state.mode = action.payload;
        },

        /**
         * Switches between light and dark mode.
         */
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
        },

    },
});

/**
 * Export actions so React components can update the theme.
 */
export const { setTheme, toggleTheme } = themeSlice.actions;


/**
 * Export the reducer so it can be registered in the Redux store.
 */
export default themeSlice.reducer;
