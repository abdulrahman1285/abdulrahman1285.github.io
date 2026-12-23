import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';

const lines = ['$ git clone barakat/portfolio', '$ npm install gsap react', '✔ compiled successfully'];

export default function Preloader({ onDone }) {
  const root = useRef(null);
  useGSAP(() => {
    if (reducedMotion) { onDone(); return; }
    const count = { v: 0 };
    gsap.timeline({ onComplete: onDone })
      .from('.boot-line', { opacity: 0, x: -20, stagger: 0.35, duration: 0.3 })
      .to(count, { v: 100, duration: 1.3, ease: 'power2.inOut',
        onUpdate: () => { root.current.querySelector('.boot-count').textContent = `${Math.round(count.v)}%`; } }, 0)
      .to('.boot-bar i', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0)
      .to('.boot-box', { opacity: 0, y: -30, duration: 0.3 }, '+=0.15')
      .to('.boot-col', { yPercent: -101, duration: 0.7, ease: 'expo.inOut', stagger: 0.07 });
  }, { scope: root });

  return (
    <div className="boot" ref={root} dir="ltr">
      {[0, 1, 2, 3, 4].map((i) => <div className="boot-col" key={i} />)}
      <div className="boot-box">
        {lines.map((l) => <p className="boot-line" key={l}>{l}</p>)}
        <div className="boot-bar"><i /></div>
        <b className="boot-count">0%</b>
      </div>
    </div>
  );
}
