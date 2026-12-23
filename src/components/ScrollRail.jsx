import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../gsap.js';
import { currentSection } from './Nav.jsx';

const wide = '(hover: hover) and (pointer: fine) and (min-width: 901px)';

// شريط سكرول بديل للكمبيوتر: مؤشر بيتسحب ونقطة لكل قسم. الموبايل بيفضل على شريطه الأصلي
export default function ScrollRail({ t }) {
  const root = useRef(null);
  const thumb = useRef(null);
  const drag = useRef(null);
  const [ticks, setTicks] = useState([]);
  const [active, setActive] = useState('home');
  const ids = Object.keys(t.nav);

  // مقاسات الشريط: طول المؤشر على قد نسبة اللي ظاهر من الصفحة
  const measure = () => {
    const max = Math.max(1, ScrollTrigger.maxScroll(window));
    const rail = root.current.clientHeight;
    const size = Math.max(54, (rail * innerHeight) / (max + innerHeight));
    return { max, size, room: rail - size };
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(wide, () => {
      const html = document.documentElement;
      html.classList.add('rail-on');
      const body = thumb.current.firstElementChild;
      const stretch = gsap.quickTo(body, 'scaleY', { duration: 0.35, ease: 'power3' });
      const move = () => {
        const { max, size, room } = measure();
        const y = Math.min(1, scrollY / max) * room;
        thumb.current.style.height = `${size}px`;
        gsap.set(thumb.current, { y });
        root.current.style.setProperty('--fill', `${y + size / 2}px`);
        setActive(currentSection(ids));
      };
      const layout = () => {
        const { max, size, room } = measure();
        setTicks(ids.map((id) => {
          const el = document.getElementById(id);
          const at = el ? Math.min(max, el.getBoundingClientRect().top + scrollY) : 0;
          return { id, y: (at / max) * room + size / 2 };
        }));
        move();
      };
      // المؤشر بيتمط مع سرعة السكرول وبيرجع لحجمه لما يقف
      const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => {
        move();
        if (!reducedMotion) stretch(1 + Math.min(Math.abs(s.getVelocity()) / 9000, 0.5));
      } });
      const rest = () => stretch(1);
      ScrollTrigger.addEventListener('scrollEnd', rest);
      ScrollTrigger.addEventListener('refresh', layout);
      layout();
      return () => {
        st.kill();
        html.classList.remove('rail-on');
        ScrollTrigger.removeEventListener('scrollEnd', rest);
        ScrollTrigger.removeEventListener('refresh', layout);
      };
    });
  }, { scope: root });

  const glide = (y) => {
    if (reducedMotion) { window.scrollTo(0, y); return; }
    gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 1, ease: 'power3.inOut', overwrite: true });
  };
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) glide(Math.min(ScrollTrigger.maxScroll(window), el.getBoundingClientRect().top + scrollY));
  };

  const down = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    gsap.killTweensOf(window);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, scroll: scrollY };
    root.current.classList.add('dragging');
  };
  const pull = (e) => {
    if (!drag.current) return;
    const { max, room } = measure();
    window.scrollTo(0, drag.current.scroll + ((e.clientY - drag.current.y) / room) * max);
  };
  const drop = () => { drag.current = null; root.current.classList.remove('dragging'); };

  // الضغط على الخط نفسه بيودّي للمكان ده
  const jump = (e) => {
    if (e.button !== 0 || e.target.closest('.rail-tick, .rail-thumb')) return;
    e.preventDefault();
    const { max, size, room } = measure();
    glide(gsap.utils.clamp(0, 1, (e.clientY - root.current.getBoundingClientRect().top - size / 2) / room) * max);
  };

  return (
    <div className="rail" ref={root} onPointerDown={jump} aria-hidden="true">
      <i className="rail-line" />
      {ticks.map(({ id, y }, i) => (
        <button type="button" tabIndex={-1} key={id} className={id === active ? 'rail-tick on' : 'rail-tick'} style={{ top: y, '--i': i }} onClick={() => goTo(id)}>
          <span>{t.nav[id]}</span>
        </button>
      ))}
      <div className="rail-thumb" ref={thumb} onPointerDown={down} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop}><i /></div>
    </div>
  );
}
