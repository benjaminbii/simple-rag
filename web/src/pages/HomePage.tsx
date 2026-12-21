import { Categories } from '../components/home/Categories';
import { FAQ } from '../components/home/FAQ';
import { Hero } from '../components/home/Hero';
import { PopularArticles } from '../components/home/PopularArticles';

/**
 * Main landing page for the TensorPass Help Center.
 */
export const HomePage = () => {
  return (
    <>
      <Hero />
      <Categories/>
      <PopularArticles/>
      <FAQ/>
    </>
  );
};
