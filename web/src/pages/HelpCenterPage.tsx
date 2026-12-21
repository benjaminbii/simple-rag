import { HelpCategories } from "../components/help/HelpCategories";
import { HelpCenterHero } from "../components/help/HelpCenterHero";

/**
 * Main Help Center page.
 *
 * Provides visitors with a central place to search
 * and browse available support resources.
 */
export const HelpCenterPage = () => {
  return (
    <>
      <HelpCenterHero />
      <HelpCategories />
    </>
  );
};
