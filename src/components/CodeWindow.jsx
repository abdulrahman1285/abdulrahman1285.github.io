import { useRef } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { tilt } from './tilt.js';

// كل سطر: قطع [نوع، نص]. em للكلمات المحجوزة و b للنصوص
const lines = [
  [['em', 'const'], ['', ' abdulrahman = {']],
  [['', '  role: '], ['b', "'Front-end & WordPress Developer'"], ['', ',']],
  [['', '  also: '], ['b', "'Accountant'"], ['', ',']],
  [['', '  city: '], ['b', "'El-Mahalla El-Kubra'"], ['', ',']],
  [['', '  stack: ['], ['b', "'React'"], ['', ', '], ['b', "'PHP'"], ['', ', '], ['b', "'MySQL'"], ['', '],']],
  [['', '  lovesCleanCode: '], ['em', 'true'], ['', ',']],
  [['', '  hire: () => '], ['b', "'let’s talk'"]],
  [['', '};']],
];
const chars = (text) => text.match(/=>|./gu).map((c, i) => <span className="ch" key={i}>{c}</span>);

// الشباك بيفتح من شريط العنوان، وبعدها الكود بيتكتب حرف حرف والمؤشر ماشي معاه
export default function CodeWindow() {
  const root = useRef(null);

  useGSAP(() => {
    if (reducedMotion) return;
    const el = root.current;
    const caret = el.querySelector('.type-caret');
    const now = { immediateRender: true };
    const typed = [];
    const follow = () => {
      const t = tl.time();
      let last = null;
      for (const [at, ch] of typed) { if (at > t) break; last = ch; }
      if (last) gsap.set(caret, { x: last.offsetLeft + last.offsetWidth, y: last.offsetTop });
    };
    const tl = gsap.timeline({ onUpdate: follow, scrollTrigger: { trigger: el, start: 'top 75%' } });
    tl.fromTo(el, { opacity: 0, y: 50, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)', ...now }, 0)
      .fromTo(el, { clipPath: 'inset(0% 0% 86% 0% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 0.6, ease: 'power3.inOut', clearProps: 'clipPath', ...now }, 0.4);
    let at = 0.95;
    el.querySelectorAll('code > div').forEach((line) => {
      tl.fromTo(line, { opacity: 0 }, { opacity: 1, duration: 0.01, ...now }, at);
      line.querySelectorAll('.ch').forEach((ch) => {
        tl.fromTo(ch, { opacity: 0 }, { opacity: 1, duration: 0.01, ...now }, at);
        typed.push([at, ch]);
        at += 0.013;
      });
      at += 0.09;
    });
  }, { scope: root });

  return (
    <div className="deal wide" ref={root} {...tilt}>
      <div className="editor" dir="ltr">
        <div className="bar"><i /><i /><i /><span>abdulrahman.js</span></div>
        <code>
          {lines.map((parts, n) => (
            <div key={n}>{parts.map(([Tag, text], i) => (Tag ? <Tag key={i}>{chars(text)}</Tag> : <span key={i}>{chars(text)}</span>))}</div>
          ))}
          <s className="type-caret" aria-hidden="true" />
        </code>
      </div>
    </div>
  );
}
