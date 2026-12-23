import { useRef } from 'react';
import { gsap, useGSAP } from '../gsap.js';

const names = { ar: 'عربي', en: 'English' };

// ستارة تبديل اللغة: بتقفل، اللغة بتتغير وراها، وبعدين بتفتح
export default function LangCurtain({ from, to, onCovered, onDone }) {
  const root = useRef(null);
  useGSAP(() => {
    const cols = { each: 0.05, from: to === 'ar' ? 'end' : 'start' };
    gsap.timeline({ onComplete: onDone })
      .fromTo('.curtain-col', { yPercent: 101 }, { yPercent: 0, duration: 0.45, ease: 'expo.inOut', stagger: cols })
      .fromTo('.curtain-old', { yPercent: 110 }, { yPercent: 0, duration: 0.3, ease: 'power3.out' }, 0.3)
      .add(onCovered, 0.68)
      .to('.curtain-old', { yPercent: -110, duration: 0.35, ease: 'power3.inOut' }, 0.8)
      .fromTo('.curtain-new', { yPercent: 110 }, { yPercent: 0, duration: 0.35, ease: 'power3.inOut' }, 0.8)
      .to('.curtain-word', { opacity: 0, duration: 0.2 }, 1.45)
      .to('.curtain-col', { yPercent: -101, duration: 0.5, ease: 'expo.inOut', stagger: cols }, 1.5);
  }, { scope: root });

  return (
    <div className="curtain" ref={root} dir="ltr" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <div className="curtain-col" key={i} />)}
      <div className="curtain-word">
        <span className={`curtain-old ${from}`}>{names[from]}</span>
        <span className={`curtain-new ${to}`}>{names[to]}</span>
      </div>
    </div>
  );
}
