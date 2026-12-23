import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { contact } from '../data.js';

export default function WhatsAppFloat({ t, ready }) {
  const ref = useRef(null);
  useGSAP(() => {
    if (reducedMotion || !ready) return;
    gsap.from(ref.current, { scale: 0, rotate: -220, duration: 1.1, delay: 1.2, ease: 'elastic.out(1, 0.55)' });
    gsap.to('.wa-icon', { keyframes: { rotate: [0, -18, 16, -10, 8, 0] }, duration: 0.8, repeat: -1, repeatDelay: 3.5, delay: 3 });
  }, { scope: ref, dependencies: [ready] });

  return (
    <a ref={ref} className="wa-float" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label={t.wa}>
      <span className="wa-tip">{t.wa}</span>
      <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
        <path fill="currentColor" d="M9 7.6c.3-.1.7 0 .9.4l.8 1.9-.7 1c.6 1.4 1.7 2.5 3.1 3.100l1-.8 1.9.9c.3.2.4.5.3.900-.2 1-1.200 1.600-2.200 1.500-3.200-.4-6-3.200-6.400-6.400-.1-1 .4-2.100 1.300-2.500Z" />
      </svg>
    </a>
  );
}
