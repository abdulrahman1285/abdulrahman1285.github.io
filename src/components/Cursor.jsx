import { useRef } from 'react';
import { gsap, useGSAP, finePointer, reducedMotion } from '../gsap.js';

export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  useGSAP(() => {
    if (!finePointer || reducedMotion) return;
    const els = [ring.current, dot.current];
    gsap.set(els, { xPercent: -50, yPercent: -50 });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e) => {
      gsap.set(dot.current, { x: e.clientX, y: e.clientY });
      rx(e.clientX); ry(e.clientY);
      gsap.set(els, { autoAlpha: 1 });
      const hot = e.target.closest?.('a, button, input, textarea, .card');
      ring.current.classList.toggle('hot', !!hot);
    };
    // المؤشر بيختفي فوق الـ iframe
    const out = (e) => { if (!e.relatedTarget || e.relatedTarget.tagName === 'IFRAME') gsap.set(els, { autoAlpha: 0 }); };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerout', out);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out); };
  });
  useGSAP(() => {
    if (reducedMotion) return;
    const burst = (e) => {
      for (let i = 0; i < 7; i++) {
        const s = document.createElement('span');
        s.className = 'spark';
        s.textContent = gsap.utils.random(['{ }', '</>', ';', '=>', '✦']);
        document.body.append(s);
        const a = (i / 7) * Math.PI * 2;
        gsap.fromTo(s, { x: e.clientX, y: e.clientY, xPercent: -50, yPercent: -50 },
          { x: e.clientX + Math.cos(a) * gsap.utils.random(35, 80), y: e.clientY + Math.sin(a) * gsap.utils.random(35, 80), rotate: gsap.utils.random(-180, 180), opacity: 0, duration: 0.7, ease: 'power3.out', onComplete: () => s.remove() });
      }
    };
    window.addEventListener('pointerdown', burst);
    return () => window.removeEventListener('pointerdown', burst);
  });
  return (<><div className="cursor-ring" ref={ring} /><div className="cursor-dot" ref={dot} /></>);
}
