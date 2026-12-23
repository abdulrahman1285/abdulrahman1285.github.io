import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../gsap.js';

const bits = ['{ }', '</>', ';', '=>', '0', '1'];

// زرار الرجوع لأول الصفحة: السائل الدهبي بيعلى مع النزول، والضغطة بتطلق السهم لفوق
export default function ToTop({ t }) {
  const ref = useRef(null);
  const flying = useRef(false);

  const { contextSafe } = useGSAP(() => {
    const el = ref.current;
    let shown = false;
    const toggle = (show) => {
      if (show === shown) return;
      shown = show;
      if (reducedMotion) { gsap.set(el, { autoAlpha: show ? 1 : 0 }); return; }
      if (show) gsap.fromTo(el, { y: 100, scale: 0.5, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.8, ease: 'back.out(1.8)', overwrite: true });
      // لو طالع بالضغطة الزرار بيكمل طيران لفوق، غير كده بينزل مكانه
      else gsap.to(el, { y: flying.current ? -160 : 100, scale: 0.5, autoAlpha: 0, duration: 0.45, ease: 'power2.in', overwrite: true });
    };
    const update = (s) => {
      // بيبدأ بشوية سائل عشان ما يبانش فاضي وهو ظاهر، وبيتملي بالظبط عند آخر الصفحة
      const level = 0.12 + 0.88 * s.progress;
      el.style.setProperty('--level', level.toFixed(4));
      el.classList.toggle('full', level > 0.55);
      toggle(s.scroll() > innerHeight * 0.8);
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
  });

  // رموز كود بتطير ورا السهم زي العادم
  const exhaust = () => {
    const r = ref.current.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const s = document.createElement('span');
      s.className = 'spark';
      s.textContent = bits[i % bits.length];
      document.body.append(s);
      gsap.fromTo(s, { x: r.left + r.width / 2, y: r.bottom - 8, xPercent: -50, yPercent: -50, scale: 0.9 },
        { x: `+=${gsap.utils.random(-38, 38)}`, y: `+=${gsap.utils.random(20, 80)}`, rotate: gsap.utils.random(-120, 120), scale: 0.3, opacity: 0,
          duration: gsap.utils.random(0.5, 0.9), delay: 0.15 + i * 0.05, ease: 'power2.out', onComplete: () => s.remove() });
    }
  };

  const launch = contextSafe(() => {
    if (flying.current) return;
    if (reducedMotion) { window.scrollTo(0, 0); return; }
    flying.current = true;
    const el = ref.current;
    const arrow = el.querySelector('.top-arrow');
    const land = () => {
      flying.current = false;
      loop.kill();
      gsap.to(arrow, { yPercent: 0, duration: 0.3, ease: 'power2.out' });
    };
    // السهم بيخرج من فوق ويدخل من تحت طول ما الصفحة طالعة
    const loop = gsap.fromTo(arrow, { yPercent: 0 }, { keyframes: [{ yPercent: -240, duration: 0.22, ease: 'power2.in' }, { yPercent: 240, duration: 0 }, { yPercent: 0, duration: 0.22, ease: 'power2.out' }], repeat: -1, delay: 0.16 });
    gsap.timeline()
      .to(el, { scaleY: 0.78, scaleX: 1.14, duration: 0.14, ease: 'power2.out', transformOrigin: '50% 100%' })
      .to(el, { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1.1, 0.4)' });
    exhaust();
    gsap.to(window, { scrollTo: { y: 0, autoKill: true, onAutoKill: land }, duration: 1.3, delay: 0.14, ease: 'power3.inOut', onComplete: land, onInterrupt: land });
  });

  return (
    <button type="button" className="to-top" ref={ref} onClick={launch} aria-label={t.toTop} title={t.toTop}>
      <span className="top-tank" aria-hidden="true"><i className="top-liquid" /></span>
      <svg className="top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.500 11.500 12 5l6.500 6.500" /></svg>
    </button>
  );
}
