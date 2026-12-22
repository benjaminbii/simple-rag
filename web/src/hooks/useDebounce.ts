import { useEffect, useState } from 'react';

/**
 * Delays updating a value until it has remained unchanged
 * for the specified number of milliseconds.
 *
 * This is useful for search fields because it prevents
 * expensive operations from running on every keystroke.
 *
 * @param value - The latest value to debounce.
 * @param delay - How long to wait before updating the value.
 * @returns The debounced value.
 */
export const useDebounce = <T,>(value: T, delay = 300): T => {
    // Store the value that will be updated after the delay.
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        // Start a timer whenever the original value changes.
        const timeoutId = window.setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // Cancel the previous timer if the value changes again.
        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [value, delay]);

    return debouncedValue;
};
