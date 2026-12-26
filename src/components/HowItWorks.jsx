import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import Icon from './Icon';
import { CLUB, STEPS } from '../data';

export default function HowItWorks() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.step', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.steps', start: 'top 80%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section className="section" id="how" ref={ref}>
      <div className="wrap">
        <div className="section-head rv">
          <p className="eyebrow">{CLUB.how.eyebrow}</p>
          <h2>{CLUB.how.title}</h2>
          <p>{CLUB.how.text}</p>
        </div>
        <div className="steps">
          {STEPS.map((s, i) => (
            <article className="step" key={i}>
              <div className="ic">
                <Icon name={s.icon} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="tag">{s.tag}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
