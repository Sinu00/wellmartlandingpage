import { Fragment } from 'react';
import Button from '../components/Button';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import { COMPANY, PAGES, SHOP_LINK } from '../data';
import useSeo from '../hooks/useSeo';

export default function About() {
  const { seo, hero, sections, cta } = PAGES.about;
  useSeo({ title: seo.title, description: seo.description, index: false });
  return (
    <main>
      <PageHero {...hero} />
      <section className="section">
        <div className="wrap about-grid">
          <article>
            {sections.map((section, i) => (
              <Fragment key={i}>
                <h2>{section.title}</h2>
                <p>{section.text}</p>
              </Fragment>
            ))}
            <div className="cta">
              <Button href={SHOP_LINK} external>
                {cta}
                <Icon name="arrow" />
              </Button>
              <Button href={`tel:${COMPANY.phone}`} variant="ghost">
                Call {COMPANY.phoneDisplay}
              </Button>
            </div>
          </article>
          <aside className="visit-card">
            <div>
              <b>Legal name</b>
              <span>{COMPANY.legalName}</span>
            </div>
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
          </aside>
        </div>
      </section>
    </main>
  );
}
