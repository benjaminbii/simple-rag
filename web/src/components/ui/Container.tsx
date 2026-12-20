import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Content rendered inside the container. */
  children: ReactNode;
}

/**
 * Reusable page container.
 *
 * Maintains consistent horizontal spacing and maximum width
 * throughout the application.
 */
export const Container = ({
  children,
  className,
  ...props
}: ContainerProps) => {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};
