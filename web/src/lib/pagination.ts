/**
 * Splits an array into pages of a specified size.
 *
 * @param items - The complete list of items.
 * @param page - The current page number (starts at 1).
 * @param pageSize - Number of items to display per page.
 * @returns Only the items belonging to the requested page.
 */
export const paginate = <T,>(
    items: T[],
    page: number,
    pageSize: number,
): T[] => {
    // Calculate the position where the current page begins.
    const startIndex = (page - 1) * pageSize;

    // Return only the items that belong to this page.
    return items.slice(startIndex, startIndex + pageSize);
};

/**
 * Calculates how many pages are needed for a list of items.
 *
 * @param totalItems - Total number of available items.
 * @param pageSize - Number of items displayed per page.
 * @returns Total number of pages.
 */
export const getTotalPages = (
    totalItems: number,
    pageSize: number,
): number => {
    return Math.ceil(totalItems / pageSize);
};
