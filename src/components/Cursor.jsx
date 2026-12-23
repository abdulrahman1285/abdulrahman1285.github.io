import { useRef } from 'react';
import { gsap, useGSAP, finePointer, reducedMotion } from '../gsap.js';

const COUNT = 16; // نقط الذيل: كل ما تزيد الذيل يطول

// السهم الدهبي نفسه في styles.css (--cur). هنا الذيل اللي بيجري وراه، والإطار اللي بياخد شكل الزراير واللينكات
export default function Cursor() {
  const tail = useRef(null);
  const frame = useRef(null);
  useGSAP(() => {
    if (!finePointer || reducedMotion) return;
    const path = tail.current.querySelector('path');
    const fade = tail.current.querySelector('linearGradient');
    const mouse = { x: 0, y: 0 };
    const pts = Array.from({ length: COUNT }, () => ({ x: 0, y: 0 }));
    const now = { x: 0, y: 0, w: 0, h: 0, r: 0, a: 0 }; // الإطار دلوقتي
    let shown = false;
    let down = false;
    let hot = null; // العنصر اللي الإطار حواليه
    let radius = 0;

    const show = (on) => {
      if (on && !shown) pts.forEach((p) => { p.x = mouse.x; p.y = mouse.y; });
      shown = on;
      if (!on) hot = null;
    };
    const move = (e) => {
      // آخر السهم من ورا، مش سنّه
      mouse.x = e.clientX + 9; mouse.y = e.clientY + 11;
      // في الكتابة وعلى اللمس مفيش ذيل
      show(e.pointerType !== 'touch' && !e.target.closest?.('input, textarea'));
      let at = shown ? e.target.closest?.('a, button') : null;
      if (at?.closest('.rail, .slide')) at = null;
      if (at && at !== hot) {
        const box = at.getBoundingClientRect();
        if (box.width > 420 || box.height > 200) at = null;
        else radius = Math.max(8, Math.min(parseFloat(getComputedStyle(at).borderRadius) || 0, box.height / 2));
      }
      hot = at;
    };

    const drawTail = (ms) => {
      let { x, y } = mouse;
      pts.forEach((p, i) => {
        const k = 1 - Math.exp(-ms / (i ? 13 : 5));
        p.x += (x - p.x) * k; p.y += (y - p.y) * k;
        ({ x, y } = p);
      });
      const end = pts[COUNT - 1];
      if (!shown || Math.hypot(pts[0].x - end.x, pts[0].y - end.y) < 1.5) { path.setAttribute('d', ''); return; }
      // شريط عريض عند السهم وبيرفع لحد ما يختفي
      const one = [], two = [];
      pts.forEach((p, i) => {
        const from = pts[Math.max(0, i - 1)], to = pts[Math.min(COUNT - 1, i + 1)];
        const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1;
        const wide = 4.5 * (1 - i / (COUNT - 1));
        one.push(`${(p.x - (dy / d) * wide).toFixed(1)} ${(p.y + (dx / d) * wide).toFixed(1)}`);
        two.unshift(`${(p.x + (dy / d) * wide).toFixed(1)} ${(p.y - (dx / d) * wide).toFixed(1)}`);
      });
      path.setAttribute('d', `M${one.concat(two).join('L')}Z`);
      fade.setAttribute('x1', pts[0].x); fade.setAttribute('y1', pts[0].y);
      fade.setAttribute('x2', end.x); fade.setAttribute('y2', end.y);
    };

    const drawFrame = (ms) => {
      // الهيدر بيتغير مع السكرول، فلو العنصر مشي من تحت الماوس بنسيبه
      if (hot && !(hot.isConnected && hot.matches(':hover'))) hot = null;
      if (!hot && now.a < 0.01) { if (now.a) { now.a = 0; frame.current.style.opacity = 0; } return; }
      let to = { x: mouse.x, y: mouse.y, w: 14, h: 14, r: 7, a: 0 };
      if (hot) {
        const box = hot.getBoundingClientRect();
        const pad = (box.height < 45 ? 3 : 6) - (down ? 3 : 0);
        to = { x: box.left + box.width / 2, y: box.top + box.height / 2, w: box.width + pad * 2, h: box.height + pad * 2, r: radius + pad, a: 1 };
        // بيبدأ صغير من عند السهم وبيكبر لشكل الزرار
        if (now.a < 0.01) Object.assign(now, { x: mouse.x, y: mouse.y, w: 14, h: 14, r: 7 });
      }
      const k = 1 - Math.exp(-ms / 65);
      for (const key in now) now[key] += (to[key] - now[key]) * k;
      const css = frame.current.style;
      css.width = `${now.w}px`; css.height = `${now.h}px`; css.borderRadius = `${now.r}px`; css.opacity = now.a;
      css.transform = `translate(${now.x - now.w / 2}px, ${now.y - now.h / 2}px)`;
    };

    const tick = (_, ms) => { drawTail(ms); drawFrame(ms); };
    const press = () => { down = true; };
    const lift = () => { down = false; };
    // بيختفوا فوق الـ iframe وبره الصفحة
    const out = (e) => { if (!e.relatedTarget || e.relatedTarget.tagName === 'IFRAME') show(false); };
    gsap.ticker.add(tick);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', lift);
    window.addEventListener('pointercancel', lift);
    document.addEventListener('pointerout', out);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', lift);
      window.removeEventListener('pointercancel', lift);
      document.removeEventListener('pointerout', out);
    };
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
  return (
    <>
      <svg className="cursor-tail" ref={tail} aria-hidden="true">
        <defs>
          <linearGradient id="tail-fade" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: 'var(--tail)' }} /><stop offset=".45" style={{ stopColor: 'var(--gold)' }} stopOpacity=".7" /><stop offset="1" style={{ stopColor: 'var(--steel)' }} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path fill="url(#tail-fade)" />
      </svg>
      <i className="cursor-frame" ref={frame} aria-hidden="true" />
    </>
  );
}
