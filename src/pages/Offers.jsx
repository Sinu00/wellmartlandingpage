import Button from '../components/Button';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import { PAGES, SHOP_LINK } from '../data';
import useSeo from '../hooks/useSeo';

export default function Offers() {
  const { seo, hero, text, cta } = PAGES.offers;
  useSeo({ title: seo.title, description: seo.description, index: false });
  return (
    <main>
      <PageHero {...hero} />
      <section className="section">
        <div className="wrap">
          <div className="offer-plain">
            <p>{text}</p>
            <Button href={SHOP_LINK} external>
              {cta}
              <Icon name="arrow" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
