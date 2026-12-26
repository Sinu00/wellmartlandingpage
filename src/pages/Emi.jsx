import Button from '../components/Button';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import { COMPANY, EMI_LINK, PAGES } from '../data';
import useSeo from '../hooks/useSeo';

export default function Emi() {
  const { seo, hero, card } = PAGES.emi;
  useSeo({ title: seo.title, description: seo.description, index: false });
  return (
    <main>
      <PageHero {...hero} />
      <section className="section">
        <div className="wrap emi-grid">
          <article className="emi-card">
            <h2>{card.title}</h2>
            <p>{card.text}</p>
            <ul className="emi-list">
              {card.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
            <div className="cta">
              <Button href={EMI_LINK} external>
                {card.cta}
                <Icon name="arrow" />
              </Button>
              <Button href={`tel:${COMPANY.phone}`} variant="ghost">
                Call {COMPANY.phoneDisplay}
              </Button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
