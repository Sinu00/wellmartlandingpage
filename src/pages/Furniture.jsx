import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import { PAGES } from '../data';
import useSeo from '../hooks/useSeo';

export default function Furniture() {
  const { seo, hero } = PAGES.furniture;
  useSeo({ title: seo.title, description: seo.description, index: false });
  return (
    <main>
      <PageHero {...hero} />
      <section className="section">
        <div className="wrap">
          <ProductGrid category="furniture" />
        </div>
      </section>
    </main>
  );
}
