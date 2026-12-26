import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { CLUB, MONTHS, TOTAL_WINNERS, monthWinners } from '../data';

const PX_PER_WINNER = 6;

export default function GrandTotal() {
  const ref = useRef(null);
  const counter = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const value = { v: 0 };
      counter.current.textContent = '0';
      gsap.to(value, {
        v: TOTAL_WINNERS,
        duration: 2.2,
        ease: 'power3.out',
        onUpdate: () => {
          counter.current.textContent = Math.round(value.v);
        },
        scrollTrigger: { trigger: counter.current, start: 'top 80%', once: true },
      });

      gsap.from('.bar .fill', {
        scaleY: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.bars', start: 'top 85%', once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section className="section total-sec" ref={ref}>
      <div className="wrap">
        <p className="eyebrow rv">{CLUB.total.eyebrow}</p>
        <div className="big-num" ref={counter}>
          {TOTAL_WINNERS}
        </div>
        <h2 className="rv">{CLUB.total.title}</h2>
        <p className="rv">{CLUB.total.text}</p>
        <div className="bars" role="img" aria-label={`Winners per month: ${MONTHS.map((m) => `${m.label} ${monthWinners(m)}`).join(', ')}`}>
          {MONTHS.map((m, i) => (
            <div key={i} className={`bar${m.bumper ? ' gold' : ''}`}>
              <div className="fill" style={{ '--h': `${monthWinners(m) * PX_PER_WINNER}px` }}>
                <b>{monthWinners(m)}</b>
              </div>
              <small>{m.bumper ? 'Bumper' : `Month ${i + 1}`}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
