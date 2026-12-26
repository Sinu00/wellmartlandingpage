import { useState } from 'react';
import { TERMS, TERMS_INTRO } from '../data';

/** Accordion that keeps exactly one term open at a time. */
export default function Terms() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section" id="terms">
      <div className="wrap terms-grid">
        <div className="sticky rv">
          <p className="eyebrow">{TERMS_INTRO.eyebrow}</p>
          <h2 className="terms-title">{TERMS_INTRO.title}</h2>
          <p>{TERMS_INTRO.text}</p>
        </div>
        <div className="acc rv">
          {TERMS.map((t, i) => (
            <details key={i} open={open === i}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(open === i ? -1 : i);
                }}
              >
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                {t.title}
                <span className="plus" />
              </summary>
              <div className="body">{t.body}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
