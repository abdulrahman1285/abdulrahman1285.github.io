import { reducedMotion } from '../gsap.js';

// الكارت بيميل ناحية الماوس، والضوء والإطار الدهبي بيمشوا معاه
const move = (e) => {
  if (reducedMotion || e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--mx', `${x * 100}%`);
  el.style.setProperty('--my', `${y * 100}%`);
  el.style.setProperty('--tx', x * 2 - 1);
  el.style.setProperty('--ty', y * 2 - 1);
};
const rest = (e) => ['--tx', '--ty'].forEach((v) => e.currentTarget.style.setProperty(v, 0));

export const tilt = { onPointerMove: move, onPointerLeave: rest };
