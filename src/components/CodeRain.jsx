import { useEffect, useRef } from 'react';
import { gsap, reducedMotion } from '../gsap.js';
import { themeColor } from '../theme.js';

const glyphs = ['{ }', '</>', '=>', '( )', ';', '[ ]', '&&', '0', '1', '$', '#', '∑'];

// خلفية الموقع كله: رموز كود بتطلع، بتتحرك مع السكرول، وبتتوصل بخطوط حوالين الماوس
export default function CodeRain() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    const mouse = { x: -999, y: -999 };
    let glow, dim, wire; // ألوان الثيم: قريب من الماوس، عادي، الخطوط
    const paint = () => { glow = themeColor('--rain-glow'); dim = themeColor('--rain'); wire = themeColor('--rain-wire'); };
    let w, h, items = [], lastY = window.scrollY;
    const size = () => {
      const d = Math.min(devicePixelRatio, 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * d; c.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      items = Array.from({ length: Math.min(75, Math.round(w / 17)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, v: 0.15 + Math.random() * 0.5,
        s: 11 + Math.random() * 12, g: glyphs[(Math.random() * glyphs.length) | 0], a: 0.07 + Math.random() * 0.2,
      }));
      draw();
    };
    const draw = () => {
      const scrolled = window.scrollY - lastY;
      lastY = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      const near = [];
      for (const p of items) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (!reducedMotion) {
          p.y -= p.v + scrolled * p.v * 0.5;
          if (d < 110 && d > 0) { p.x += (dx / d) * 2; p.y += (dy / d) * 2; }
          if (p.y < -20 || p.y > h + 20) { p.y = ((p.y % (h + 40)) + h + 40) % (h + 40) - 20; p.x = Math.random() * w; }
        }
        if (d < 190) near.push({ p, d });
        ctx.font = `${p.s}px "JetBrains Mono", monospace`;
        ctx.fillStyle = d < 190 ? `rgba(${glow},${p.a + 0.35})` : `rgba(${dim},${p.a})`;
        ctx.fillText(p.g, p.x, p.y);
      }
      for (const { p, d } of near) {
        ctx.strokeStyle = `rgba(${wire},${(1 - d / 190) * 0.55})`;
        ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y - p.s / 3); ctx.stroke();
      }
    };
    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const retheme = () => { paint(); draw(); };
    paint();
    size();
    window.addEventListener('themechange', retheme);
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move);
    if (!reducedMotion) gsap.ticker.add(draw);
    return () => { gsap.ticker.remove(draw); window.removeEventListener('themechange', retheme); window.removeEventListener('resize', size); window.removeEventListener('pointermove', move); };
  }, []);
  return <canvas className="code-rain" ref={ref} aria-hidden="true" />;
}
