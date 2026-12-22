interface HighlightTextProps {
  /** Text that may contain matches for the search query. */
  text: string;

  /** Search term whose matches should be highlighted. */
  query: string;
}

/**
 * Highlights every occurrence of the search query within a text string.
 *
 * The original text is preserved, while matching portions receive
 * a visible background so visitors can spot relevant keywords.
 */
export const HighlightText = ({ text, query }: HighlightTextProps) => {
  const normalizedQuery = query.trim();

  // Display the original text when there is no search query.
  if (!normalizedQuery) {
    return <>{text}</>;
  }

  // Escape special regex characters so searches like "C++" work safely.
  const escapedQuery = normalizedQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escapedQuery})`, "gi"));

  return (
    <>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === normalizedQuery.toLowerCase();

        return isMatch ? (
          <mark
            key={index}
            className="rounded bg-amber-100 px-0.5 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </>
  );
};
