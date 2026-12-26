import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Icon from '../components/Icon';
import ProductGrid from '../components/ProductGrid';
import { COMPANY, PAGES, SHOP_LINK } from '../data';
import { FEATURED } from '../data/products';
import { mediaUrl } from '../lib/media';
import useSeo from '../hooks/useSeo';

export default function Home() {
  const { seo, hero, categories, products, visit, clubNote } = PAGES.home;
  useSeo({ title: seo.title, description: seo.description, index: false });
  const tiles = [
    { to: '/furniture', ...categories.furniture },
    { to: '/electronics', ...categories.electronics },
  ];

  return (
    <main>
      <section className="shop-hero">
        <div className="wrap shop-hero-grid">
          <div>
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="lede">{hero.lede}</p>
            <div className="cta">
              <Button href={SHOP_LINK} external>
                {hero.primaryCta}
                <Icon name="arrow" />
              </Button>
              <Button href={COMPANY.mapsUrl} variant="ghost" external>
                {hero.secondaryCta}
              </Button>
            </div>
            <p className="shop-address">
              {COMPANY.addressLines.join(', ')} · {COMPANY.phoneDisplay}
            </p>
          </div>
          <div className="shop-hero-art">
            <img src={mediaUrl(hero.image)} alt={hero.imageAlt} />
          </div>
        </div>
      </section>

      <section className="section cats">
        <div className="wrap">
          <div className="section-head">
            <h2>{categories.title}</h2>
          </div>
          <div className="cat-grid">
            {tiles.map((tile) => (
              <Link to={tile.to} className="cat-tile" key={tile.to}>
                <img src={mediaUrl(tile.image)} alt="" />
                <div>
                  <h3>{tile.title}</h3>
                  <p>{tile.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="wrap">
          <div className="section-head">
            <h2>{products.title}</h2>
            <p>{products.text}</p>
          </div>
          <ProductGrid featured={FEATURED} />
        </div>
      </section>

      <section className="section visit">
        <div className="wrap visit-grid">
          <div>
            <p className="eyebrow">{visit.eyebrow}</p>
            <h2>{visit.title}</h2>
            <p>{visit.text}</p>
            <div className="cta">
              <Button href={`tel:${COMPANY.phone}`} variant="ghost">
                Call {COMPANY.phoneDisplay}
              </Button>
              <Button href={COMPANY.mapsUrl} variant="ghost" external>
                Google Maps
              </Button>
            </div>
          </div>
          <address className="visit-card">
            <div>
              <b>Showroom</b>
              {COMPANY.addressLines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
            <div>
              <b>Phone</b>
              <a href={`tel:${COMPANY.phone}`}>{COMPANY.phoneDisplay}</a>
            </div>
            <div>
              <b>Email</b>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </address>
        </div>
      </section>

      <section className="section club-note">
        <div className="wrap">
          <div className="club-note-card">
            <div>
              <h2>{clubNote.title}</h2>
              <p>{clubNote.text}</p>
            </div>
            <Button to="/winners-club" variant="ghost">
              {clubNote.cta}
              <Icon name="arrow" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
