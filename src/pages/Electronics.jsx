import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import { PAGES } from '../data';
import useSeo from '../hooks/useSeo';

export default function Electronics() {
  const { seo, hero } = PAGES.electronics;
  useSeo({ title: seo.title, description: seo.description, index: false });
  return (
    <main>
      <PageHero {...hero} />
      <section className="section">
        <div className="wrap">
          <ProductGrid category="electronics" />
        </div>
      </section>
    </main>
  );
}
