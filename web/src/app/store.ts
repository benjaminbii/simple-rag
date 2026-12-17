import { configureStore } from '@reduxjs/toolkit';
import themeReducer from '../features/theme/themeSlice';

/**
 * Creates the central Redux store for the application.
 *
 * Feature reducers will be registered here as we build
 * the theme, authentication, and notification features.
 */
export const store = configureStore({
    reducer: {
        theme: themeReducer,
    },
});

/**
 * Represents the complete state managed by the Redux store.
 * Automatically updates its type when new reducers are added.
 */
export type RootState = ReturnType<typeof store.getState>;

/**
 * Represents the type of Redux's dispatch function.
 * Used to ensure dispatched actions are correctly typed.
 */
export type AppDispatch = typeof store.dispatch;
