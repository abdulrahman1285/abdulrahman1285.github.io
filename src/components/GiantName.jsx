import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { themeColor } from '../theme.js';

// الاسم الكبير: الحروف القريبة من الماوس بتطلع وتتمط وتغير لونها، والضغطة بتعمل موجة
export default function GiantName() {
  const root = useRef(null);
  useGSAP(() => {
    if (reducedMotion) return;
    const el = root.current;
    const letters = gsap.utils.toArray('span', el);
    gsap.from(letters, { yPercent: 110, rotate: 20, stagger: 0.07, duration: 1, ease: 'back.out(1.7)', scrollTrigger: { trigger: el, start: 'top 98%' } });

    const move = (e) => {
      const paint = gsap.utils.interpolate([themeColor('--gold-big'), themeColor('--steel'), themeColor('--text')]);
      letters.forEach((s) => {
        const r = s.getBoundingClientRect();
        const near = Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / (r.width * 2.2));
        gsap.to(s, { y: -42 * near, scaleY: 1 + 0.28 * near, color: paint(near), duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      });
    };
    const rest = () => gsap.to(letters, { y: 0, scaleY: 1, color: themeColor('--gold-big'), duration: 1.2, ease: 'elastic.out(1, 0.3)', stagger: 0.03, overwrite: 'auto', onComplete: () => gsap.set(letters, { clearProps: 'color' }) });
    const wave = () => gsap.to(letters, { rotationY: '+=360', duration: 0.8, ease: 'power2.inOut', stagger: 0.07 });

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', rest);
    el.addEventListener('click', wave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', rest); el.removeEventListener('click', wave); };
  }, { scope: root });

  return (
    <b className="giant" ref={root} aria-hidden="true" dir="ltr">
      {[...'BARAKAT'].map((ch, i) => <span key={i}>{ch}</span>)}
    </b>
  );
}
