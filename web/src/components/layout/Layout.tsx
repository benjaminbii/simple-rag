import type { ReactNode } from "react";

import { Header } from "./Header";
import { Footer } from "./Footer";

/**
 * Defines the content accepted by the application layout.
 */
interface LayoutProps {
  /** The page content displayed between the header and footer. */
  children: ReactNode;
}

/**
 * Shared layout for public-facing pages.
 *
 * Keeps the header and footer consistent while allowing
 * each page to provide its own content through children.
 */
export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Main content expands to fill available vertical space. */}
      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};
