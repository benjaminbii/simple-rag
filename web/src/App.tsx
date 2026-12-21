import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { HelpCenterPage } from "./pages/HelpCenterPage";
import { ArticlePage } from "./pages/ArticlePage";
import { CategoryPage } from "./pages/CategoryPage";

/**
 * Root application component.
 *
 * BrowserRouter enables client-side navigation.
 * Routes determines which page should be displayed
 * based on the current URL.
 */
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          {/* Dynamic category pages. */}
          <Route path="/help/:categoryId" element={<CategoryPage />} />
          <Route path="/help/articles/:articleId" element={<ArticlePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
