import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines conditional class names and resolves conflicting
 * Tailwind CSS utility classes.
 *
 * clsx handles conditional classes, while tailwind-merge
 * removes conflicting Tailwind utilities.
 */
export const cn = (...inputs: ClassValue[]) => {
    return twMerge(clsx(inputs));
}
