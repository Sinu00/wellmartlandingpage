import { useEffect, useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import ConfettiCanvas from './ConfettiCanvas';
import Button from './Button';
import Icon from './Icon';
import RichText, { Lines } from './RichText';
import bag from '../assets/bag-white.png';
import { CLUB, JOIN_LINK } from '../data';
import { onScrollTo } from '../lib/scroll';

// The four bubble positions around the bag mark.
const ORB_CLASSES = ['o1', 'pink o2', 'o3', 'pink o4'];

/** `play` flips to true when the loader curtain starts lifting. */
export default function Hero({ play }) {
  const ref = useRef(null);
  const intro = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true });
      const introEls = gsap.utils.toArray('[data-intro]').filter((el) => el.tagName !== 'H1');

      tl.from('.line > span', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.09 }, 0)
        .from(introEls, { y: 26, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.15)
        .from('.hero-art', { scale: 0.8, autoAlpha: 0, duration: 1.1, ease: 'power3.out' }, 0.1)
        .from('.orb', { scale: 0, duration: 0.7, ease: 'back.out(2)', stagger: 0.08 }, 0.5);
      intro.current = tl;

      if (prefersReducedMotion()) {
        tl.progress(1);
        return;
      }

      // Idle float for the orbs and the bag mark.
      gsap.utils.toArray('.orb').forEach((orb, i) =>
        gsap.to(orb, { y: i % 2 ? 10 : -10, duration: 2.2 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      );
      gsap.to('.hero-art .bag', { y: -12, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    },
    { scope: ref }
  );

  useEffect(() => {
    if (play) intro.current?.play();
  }, [play]);

  const { hero } = CLUB;

  return (
    <section className="hero" id="top" ref={ref}>
      <ConfettiCanvas />
      <div className="wrap">
        <div className="hero-copy">
          <p className="eyebrow" data-intro>
            {hero.eyebrow}
          </p>
          <h1 data-intro>
            {hero.headline.split('\n').map((line, i) => (
              <span className="line" key={i}>
                <span>
                  <RichText text={line} />
                </span>
              </span>
            ))}
          </h1>
          <p className="lede" data-intro>
            {hero.lede}
          </p>
          <div className="cta" data-intro>
            <Button href={JOIN_LINK} external>
              {hero.primaryCta}
              <Icon name="arrow" />
            </Button>
            <Button href="#/winners-club" variant="ghost" onClick={onScrollTo('prizes')}>
              {hero.secondaryCta}
            </Button>
          </div>
          <div className="stats" data-intro>
            {hero.stats.map((stat, i) => (
              <div className="stat" key={i}>
                <b className="num">
                  <RichText text={stat.value} />
                </b>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-art">
          <div className="ring" />
          <div className="ring r2" />
          <div className="ring r3" />
          {hero.orbs.slice(0, ORB_CLASSES.length).map((label, i) => (
            <div key={i} className={`orb ${ORB_CLASSES[i]}`}>
              {/* One word per line, so two short words fit the bubble. */}
              <Lines text={label.trim().replace(/\s+/g, '\n')} />
            </div>
          ))}
          <div className="bag">
            <img src={bag} alt="WellMart shopping bag mark" />
          </div>
        </div>
      </div>
    </section>
  );
}
