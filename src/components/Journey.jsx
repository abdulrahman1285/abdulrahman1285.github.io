import { useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import Heading from './Heading.jsx';
import { useReveal } from './useReveal.js';

// كروت جنب بعض: الكارت اللي تقف عليه أو تدوسه بيتفتح
export default function Journey({ t }) {
  const root = useRef(null);
  const [open, setOpen] = useState(0);
  useReveal(root);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.fold', { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.folds', start: 'top 85%' } });
  }, { scope: root });

  // الفتح بالوقوف للماوس بس، واللمس بيفتح بالضغط
  const hover = (i) => (e) => { if (e.pointerType === 'mouse') setOpen(i); };

  return (
    <section className="section" id="journey" ref={root}>
      <div className="wrap">
        <Heading kicker={t.journey.kicker} title={t.journey.title} ghost="JOURNEY" />
        <div className="folds">
          {t.journey.items.map(([date, title, place], i) => (
            <button
              type="button" key={title} className={i === open ? 'fold open' : 'fold'} aria-expanded={i === open}
              onClick={() => setOpen(i)} onFocus={() => setOpen(i)} onPointerEnter={hover(i)}
            >
              <span className="fold-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="fold-closed">{title}</span>
              <span className="fold-body">
                <span className="fold-date" dir="auto">{date}</span>
                <strong>{title}</strong>
                <span className="fold-place" dir="auto">{place}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
