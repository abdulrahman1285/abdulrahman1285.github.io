import { useRef } from 'react';
import { gsap, useGSAP, finePointer, reducedMotion } from '../gsap.js';
import { tools } from '../data.js';

// أدوات بتتفاعل مع الماوس: اللي تحته بيتملي وينطّ، واللي حواليه بيتزحزح وبيرجع بمرونة
export default function Tools({ label }) {
  const root = useRef(null);
  useGSAP(() => {
    if (!finePointer || reducedMotion) return;
    const box = root.current;
    const spring = { duration: 0.8, ease: 'elastic.out(1, 0.4)' };
    // الحركة على .pill من جوه، عشان مكان .tool يفضل ثابت تحت الماوس
    const list = gsap.utils.toArray('.tool').map((el) => {
      const pill = el.firstElementChild;
      return { el, pill, x: gsap.quickTo(pill, 'x', spring), y: gsap.quickTo(pill, 'y', spring), r: gsap.quickTo(pill, 'rotation', spring) };
    });
    let on = null;
    const move = (e) => {
      const at = e.target.closest('.tool');
      const b = box.getBoundingClientRect();
      const mx = e.clientX - b.left, my = e.clientY - b.top;
      if (at !== on) {
        if (at) {
          at.style.setProperty('--x', `${mx - at.offsetLeft}px`);
          at.style.setProperty('--y', `${my - at.offsetTop}px`);
          gsap.fromTo(at.firstElementChild, { scale: 0.92 }, { scale: 1.12, duration: 0.7, ease: 'elastic.out(1.2, 0.4)', overwrite: 'auto' });
        }
        if (on) gsap.to(on.firstElementChild, { scale: 1, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
        on?.classList.remove('on');
        at?.classList.add('on');
        on = at;
      }
      for (const t of list) {
        const dx = t.el.offsetLeft + t.el.offsetWidth / 2 - mx;
        const dy = t.el.offsetTop + t.el.offsetHeight / 2 - my;
        if (t.el === at) { t.x(-dx * 0.18); t.y(-dy * 0.2 - 4); t.r(gsap.utils.clamp(-5, 5, -dx * 0.08)); continue; }
        const d = Math.hypot(dx, dy) || 1;
        const push = at ? Math.max(0, 1 - d / 230) : 0;
        t.x((dx / d) * push * 20); t.y((dy / d) * push * 14); t.r((dx / d) * push * 8);
      }
    };
    const leave = () => {
      if (on) { gsap.to(on.firstElementChild, { scale: 1, duration: 0.4, ease: 'power3.out', overwrite: 'auto' }); on.classList.remove('on'); on = null; }
      for (const t of list) { t.x(0); t.y(0); t.r(0); }
    };
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', leave);
    return () => { box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); };
  }, { scope: root });

  return (
    <div className="tools" ref={root}>
      <span>{label}</span>
      {tools.map((x) => <b className="tool" key={x} dir="ltr"><span className="pill">{x}</span></b>)}
    </div>
  );
}
