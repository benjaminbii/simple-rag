import type { HTMLAttributes, ReactNode } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Content rendered inside the container. */
  children: ReactNode;
}

/**
 * Reusable page container.
 *
 * Keeps content aligned consistently across the application
 * while preventing it from becoming excessively wide.
 */

export const Container = ({
  children,
  className = "",
  ...props
}: ContainerProps) => {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
