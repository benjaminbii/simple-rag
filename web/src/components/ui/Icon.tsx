/**
 * Defines the icons currently supported by the application.
 * Add new icon names here as the UI grows.
 */
export type IconName = "moon" | "sun" | "search";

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
    </svg>
  );
};
