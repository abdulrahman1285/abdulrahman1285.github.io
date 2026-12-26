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
    const mm = gsap.matchMedia(root);
    const scrollTrigger = { trigger: '.folds', start: 'top 75%', invalidateOnRefresh: true };
    // الكروت بتتفرد من النص زي مروحة ورق وكلها بنفس العرض، وبعدها الكارت الأول بيتفتح (--o من 0 لـ 1)
    mm.add('(min-width: 801px)', () => {
      const cards = gsap.utils.toArray('.fold');
      const box = root.current.querySelector('.folds');
      const mid = (cards.length - 1) / 2;
      const dir = getComputedStyle(box).direction === 'rtl' ? -1 : 1;
      const step = () => (box.offsetWidth + 10) / cards.length;
      gsap.timeline({ scrollTrigger })
        .fromTo(box, { '--o': 0 }, { '--o': 1, duration: 0.5, ease: 'power2.inOut', immediateRender: true }, 1)
        .fromTo(cards, {
          x: (n) => (mid - n) * dir * step(), y: 60, rotate: (n) => (n - mid) * dir * 9, transformOrigin: '50% 130%',
        }, { x: 0, y: 0, rotate: 0, duration: 1.1, ease: 'back.out(1.1)', delay: 0.25, clearProps: 'transform', immediateRender: true }, 0)
        .fromTo(cards, { opacity: 0 }, { opacity: 1, duration: 0.35, clearProps: 'opacity', immediateRender: true }, 0);
    });
    // وعلى الموبايل بتتفك لتحت طيّة ورا طيّة
    mm.add('(max-width: 800px)', () => {
      gsap.fromTo('.fold', { rotateX: -85, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%' },
        { rotateX: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.4)', stagger: 0.09, clearProps: 'transform,opacity', scrollTrigger });
    });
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
