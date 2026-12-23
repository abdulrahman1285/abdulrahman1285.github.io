import { useRef } from 'react';
import { gsap, useGSAP, finePointer, reducedMotion } from '../gsap.js';

// زرار مغناطيسي: بيتشد ناحية الماوس، واللون بيتملي من مكان دخول الماوس
export default function Magnetic({ as: Tag = 'a', children, ...props }) {
  const ref = useRef(null);
  useGSAP(() => {
    const el = ref.current;
    const spot = (e) => {
      const r = el.getBoundingClientRect();
      // offsetWidth بيتجاهل الـ transform فالمكان يفضل مظبوط
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointerenter', spot);
    el.addEventListener('pointerleave', spot);
    const off = () => { el.removeEventListener('pointerenter', spot); el.removeEventListener('pointerleave', spot); };
    if (!finePointer || reducedMotion) return off;

    const opts = { duration: 0.6, ease: 'elastic.out(1, 0.4)' };
    const label = el.firstElementChild;
    const x = gsap.quickTo(el, 'x', opts);
    const y = gsap.quickTo(el, 'y', opts);
    const lx = gsap.quickTo(label, 'x', opts);
    const ly = gsap.quickTo(label, 'y', opts);
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2;
      const dy = e.clientY - r.top - r.height / 2;
      x(dx * 0.3); y(dy * 0.4); lx(dx * 0.12); ly(dy * 0.18);
    };
    const leave = () => { x(0); y(0); lx(0); ly(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { off(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  });
  return <Tag ref={ref} {...props}><span className="label">{children}</span></Tag>;
}
