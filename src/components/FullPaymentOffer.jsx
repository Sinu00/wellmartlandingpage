import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';
import Button from './Button';
import { CLUB, FULL_PAY_LINK } from '../data';
import { onScrollTo } from '../lib/scroll';

export default function FullPaymentOffer() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.to('.lid', {
        rotation: -8,
        y: -10,
        duration: 1.4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        transformOrigin: '20% 100%',
      });
      gsap.to('.spark', { scale: 1.6, opacity: 0.3, duration: 1, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
    },
    { scope: ref }
  );

  const { offer } = CLUB;

  return (
    <section className="section offer" ref={ref}>
      <div className="wrap">
        <div className="offer-card rv">
          <div>
            <p className="eyebrow gold">{offer.eyebrow}</p>
            <h2>{offer.title}</h2>
            <p>{offer.text}</p>
            <div className="cta">
              <Button href={FULL_PAY_LINK} variant="gold" external>
                {offer.primaryCta}
              </Button>
              <Button href="#/winners-club" variant="ghost" onClick={onScrollTo('terms')}>
                {offer.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="gift" aria-hidden="true">
            <div className="box" />
            <div className="ribbon-v" />
            <div className="ribbon-h" />
            <div className="lid" />
            <div className="q">?</div>
            <span className="spark s1" />
            <span className="spark s2" />
            <span className="spark s3" />
          </div>
        </div>
      </div>
    </section>
  );
}
