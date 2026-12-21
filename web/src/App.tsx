import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { HelpCenterPage } from "./pages/HelpCenterPage";
import { ArticlePage } from "./pages/ArticlePage";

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
          <Route path="/help/articles/:articleId" element={<ArticlePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
