import { useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { contact } from '../data.js';
import Magnetic from './Magnetic.jsx';
import Icon from './Icon.jsx';

// طلب المشروع في خطوتين وبعدين رسالة واتساب جاهزة
export default function OrderForm({ c }) {
  const root = useRef(null);
  const [type, setType] = useState(null);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.step-in > *', { x: type === null ? -50 : 50, opacity: 0, duration: 0.55, ease: 'power3.out', stagger: 0.07 });
    gsap.to('.order-bar i', { scaleX: type === null ? 0.5 : 1, duration: 0.6, ease: 'power3.inOut' });
  }, { scope: root, dependencies: [type] });

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `${c.greet(f.get('name'))}\n${c.want}: ${c.types[type][1]}\n${f.get('msg')}`;
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <div className="order" ref={root}>
      <h3>{c.order}</h3>
      <div className="order-bar"><i /></div>
      {type === null ? (
        <div className="step-in choices" key="pick">
          {c.types.map(([icon, label], i) => (
            <button type="button" key={label} onClick={() => setType(i)}>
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
  );
}
