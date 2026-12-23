/**
 * Defines the icons currently supported by the application.
 * Add new icon names here as the UI grows.
 */
export type IconName =
  | "moon"
  | "sun"
  | "search"
  | "arrow-right"
  | "book-open"
  | "user-round"
  | "credit-card"
  | "shield-check"
  | "plus"
  | "minus"
  | "x"
  | "arrow-left"
  | "menu";

interface IconProps {
  /** Identifies which icon should be rendered. */
  name: IconName;

  /** Optional Tailwind classes for sizing and styling. */
  className?: string;
}

/**
 * Reusable SVG icon component.
 *
 * Centralizes SVG markup so other components can display
 * icons without duplicating their SVG definitions.
 */
export const Icon = ({ name, className = "size-5" }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {name === "moon" && (
        <path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5a8.5 8.5 0 1 0 11.7 11.7Z" />
      )}

      {name === "sun" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m14.14 0-1.42-1.42M6.35 6.35 4.93 4.93" />
        </>
      )}

      {name === "search" && (
        <>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </>
      )}
      {name === "arrow-right" && <path d="M5 12h14m-7-7 7 7-7 7" />}
      {name === "book-open" && (
        <path d="M12 7v14m0-14C10.5 5.5 8.5 5 5 5H3v14h3c3.5 0 5 .5 6 2m0-14c1.5-1.5 3.5-2 7-2h2v14h-3c-3.5 0-5 .5-6 2" />
      )}

      {name === "user-round" && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21a7 7 0 0 1 14 0" />
        </>
      )}

      {name === "credit-card" && (
        <>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </>
      )}

      {name === "shield-check" && (
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4" />
      )}

      {name === "plus" && <path d="M12 5v14m-7-7h14" />}

      {name === "minus" && <path d="M5 12h14" />}
      {name === "x" && <path d="m18 6-12 12M6 6l12 12" />}
      {name === "arrow-left" && <path d="M19 12H5m7 7-7-7 7-7" />}
      {name === "menu" && <path d="M4 6h16M4 12h16M4 18h16" />}
    </svg>
  );
};
