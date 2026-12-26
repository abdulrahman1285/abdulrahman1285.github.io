import { useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { contact } from '../data.js';
import Magnetic from './Magnetic.jsx';
import Icon from './Icon.jsx';
import { tilt } from './tilt.js';

// طلب المشروع في خطوتين وبعدين رسالة واتساب جاهزة
export default function OrderForm({ c }) {
  const root = useRef(null);
  const [type, setType] = useState(null);

  const leaving = useRef(false);
  const entered = useRef(false);

  const { contextSafe } = useGSAP(() => {
    if (reducedMotion) return;
    leaving.current = false;
    const now = { immediateRender: true };
    const q = gsap.utils.selector(root);
    if (type !== null) {
      // الخطوة التانية: الخانات بتتفك لتحت واحدة ورا التانية
      gsap.fromTo(q('.order-bar i'), { scaleX: 0.5 }, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' });
      gsap.fromTo(q('.step-in > *'), { rotateX: -80, y: -12, opacity: 0, transformPerspective: 700, transformOrigin: '50% 0%' },
        { rotateX: 0, y: 0, opacity: 1, duration: 0.6, ease: 'back.out(1.5)', stagger: 0.09, clearProps: 'transform,opacity' });
      return;
    }
    // الخطوة الأولى: الشريط بيتشحن والاختيارات بتتقلب زي كروت الذاكرة
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 72%' } });
    if (!entered.current) {
      tl.fromTo(root.current, { opacity: 0, y: 60, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.5)', clearProps: 'transform', ...now }, 0);
    }
    const start = entered.current ? 0 : 0.3;
    tl.fromTo(q('.order-bar i'), { scaleX: 0 }, { scaleX: 0.5, duration: 0.8, ease: 'power3.inOut', ...now }, start);
    q('.choices button').forEach((card, n) => {
      const at = start + 0.1 + n * 0.13;
      tl.fromTo(card, { rotateY: -180, scale: 0.7, transformPerspective: 800 }, { rotateY: 0, scale: 1, duration: 0.8, ease: 'back.out(1.4)', clearProps: 'transform', ...now }, at);
      card.querySelectorAll('.line-icon path').forEach((path, k) => {
        tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut', clearProps: 'strokeDashoffset', ...now }, at + 0.35 + k * 0.1);
      });
    });
  }, { scope: root, dependencies: [type], revertOnUpdate: true });

  // الكارت اللي اتختار بيروح للنص ويكبر، والباقي بيطير على الأطراف
  const pick = contextSafe((n) => {
    if (leaving.current) return;
    entered.current = true;
    if (reducedMotion) { setType(n); return; }
    leaving.current = true;
    const box = root.current.querySelector('.choices');
    const cards = [...box.children];
    const off = (el) => [box.offsetLeft + box.offsetWidth / 2 - el.offsetLeft - el.offsetWidth / 2, box.offsetTop + box.offsetHeight / 2 - el.offsetTop - el.offsetHeight / 2];
    const tl = gsap.timeline({ onComplete: () => setType(n) });
    cards.forEach((el, k) => {
      const [x, y] = off(el);
      if (k === n) {
        gsap.set(el, { zIndex: 1 });
        tl.to(el, { x, y, scale: 1.12, duration: 0.4, ease: 'back.out(1.6)' }, 0).to(el, { scale: 0.6, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.5);
      } else {
        tl.to(el, { x: -x * 1.3, y: -y * 1.3, rotate: x > 0 ? -25 : 25, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0);
      }
    });
  });

  // اللون الدهبي بيتملي من المكان اللي الماوس دخل منه
  const ink = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - b.top}px`);
  };

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `${c.greet(f.get('name'))}\n${c.want}: ${c.types[type][1]}\n${f.get('msg')}`;
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <div className={type === null ? 'deal wide' : 'deal wide still'} ref={root} {...tilt}>
    <div className="order">
      <h3>{c.order}</h3>
      <div className="order-bar"><i /></div>
      {type === null ? (
        <div className="step-in choices" key="pick">
          {c.types.map(([icon, label], i) => (
            <button type="button" key={label} onClick={() => pick(i)} onPointerEnter={ink} onPointerLeave={ink}>
              <Icon name={icon} />{label}
            </button>
          ))}
        </div>
      ) : (
        <form className="step-in" key="form" onSubmit={send}>
          <button type="button" className="chosen" onClick={() => setType(null)}>{c.types[type][1]} — {c.change}</button>
          <input name="name" required placeholder={c.name} aria-label={c.name} autoFocus />
          <textarea name="msg" required rows="4" placeholder={c.msg} aria-label={c.msg} />
          <Magnetic as="button" className="btn primary" type="submit">{c.send} ↗</Magnetic>
        </form>
      )}
    </div>
    </div>
  );
}
