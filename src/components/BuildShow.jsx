import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../gsap.js';
import { glide } from '../scroll.js';
import Heading from './Heading.jsx';
import Icon from './Icon.jsx';
import { useReveal } from './useReveal.js';

const STEPS = 5;

const code = [
  '/* تخصيص الثيم حسب تصميم Figma */',
  ':root {',
  '  --primary: #5b7c99;',
  '  --radius: 16px;',
  '}',
  '.product-card {',
  '  border-radius: var(--radius);',
  '  transition: transform .3s;',
  '}',
];

function Store({ b }) {
  return (
    <div className="site">
      <div className="s-nav"><strong>{b.shop}</strong><span /><span /><span /><em><Icon name="cart" /><b className="count">1</b></em></div>
      <div className="s-hero"><h4>{b.headline}</h4><p>{b.sub}</p><span className="s-buy">{b.buy}</span></div>
      <div className="products">{['shoe', 'headphones', 'watch', 'bag'].map((e) => <div className="product" key={e}><Icon name={e} /><i /><i /></div>)}</div>
    </div>
  );
}

// شاشة كل خطوة
function Screen({ step, platform, b }) {
  if (step === 0) {
    return (
      <div className="figma">
        <div className="f-frame desk pop"><i className="f-nav" /><i className="f-banner" /><div><i /><i /><i /></div></div>
        <div className="f-frame phone pop"><i className="f-nav" /><i className="f-banner" /><i /><i /></div>
        <span className="f-note n1 pop">{b.notes[0]}</span>
        <span className="f-note n2 pop">{b.notes[1]}</span>
        <div className="swatches">{['#5b7c99', '#d4a95a', '#0b1220', '#f2efe9'].map((c) => <i className="pop" key={c} style={{ background: c }} />)}</div>
      </div>
    );
  }
  if (step === 1) {
    return platform === 'salla' ? (
      <div className="src" dir="ltr">{code.map((l, i) => <div className="type" key={i} dir="auto">{l}</div>)}</div>
    ) : (
      <div className="plugins">
        {b.plugins.map(([icon, name, why]) => (
          <div className="plugin pop" key={name}>
            <Icon name={icon} />
            <div><strong>{name}</strong><small>{why}</small></div>
            <i className="switch" />
          </div>
        ))}
      </div>
    );
  }
  if (step === 3) {
    return (
      <ul className="checks">
        {b.checks.map((c) => <li className="pop" key={c}><i>✓</i>{c}</li>)}
      </ul>
    );
  }
  return (
    <>
      <Store b={b} />
      {step === 4 && <><div className="toast pop">{b.toast}</div><div className="stamp">{b.stamp}</div></>}
    </>
  );
}

// مشهد "بشتغل إزاي": الصفحة بتثبت وكل خطوة بتظهر مع السكرول
export default function BuildShow({ t }) {
  const root = useRef(null);
  const trigger = useRef(null);
  const [step, setStep] = useState(0);
  const [platform, setPlatform] = useState('salla');
  const [visit, setVisit] = useState(0); // بيزيد مع كل رجوع للقسم فحركة الخطوة تتعاد
  const b = t.build;
  const [title, body] = b.steps[platform][step];
  useReveal(root);

  useGSAP(() => {
    if (reducedMotion) return;
    trigger.current = ScrollTrigger.create({
      trigger: root.current, start: 'top top', end: '+=3000', pin: true,
      onUpdate: (s) => setStep(Math.min(STEPS - 1, Math.floor(s.progress * STEPS))),
    });
  }, { scope: root });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisit((v) => v + 1); }, { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // الحركة بتشتغل كاملة مع كل خطوة حتى لو العميل وقف السكرول
  useGSAP(() => {
    if (reducedMotion) return;
    const q = gsap.utils.selector(root);
    const from = (sel, vars) => { const els = q(sel); if (els.length) gsap.from(els, vars); };
    from('.caption > *', { y: 24, opacity: 0, duration: 0.45, stagger: 0.07 });
    from('.screen .pop', { y: 40, scale: 0.6, opacity: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(1.6)' });
    from('.screen .type', { clipPath: 'inset(0 100% 0 0)', duration: 0.3, stagger: 0.18, ease: 'none' });
    from('.screen .switch', { '--on': 0, duration: 0.3, stagger: 0.2, delay: 0.5 });
    from('.screen .checks i', { scale: 0, rotate: -180, duration: 0.4, stagger: 0.2, delay: 0.3, ease: 'back.out(3)' });
    from('.screen .site > *, .screen .product', { y: 60, opacity: 0, duration: 0.5, stagger: 0.09 });
    from('.screen .stamp', { scale: 4, opacity: 0, rotate: -40, duration: 0.5, delay: 0.7, ease: 'power4.in' });
  }, { scope: root, dependencies: [step, platform, visit], revertOnUpdate: true });

  const go = (i) => {
    const st = trigger.current;
    if (!st) { setStep(i); return; }
    glide(st.start + ((i + 0.5) / STEPS) * (st.end - st.start), { duration: 0.8 });
  };

  return (
    <section className="build" ref={root}>
      <div className="wrap">
        <Heading kicker={b.kicker} title={b.title} />
        <div className="platforms" role="group">
          {b.platforms.map(([id, label]) => (
            <button type="button" key={id} className={id === platform ? 'active' : ''} aria-pressed={id === platform} onClick={() => setPlatform(id)}>{label}</button>
          ))}
        </div>
        <div className="flow">
          <div className="explain">
            <ol className="dots">
              {b.steps[platform].map(([name], i) => (
                <li key={i} className={i <= step ? 'on' : ''}>
                  <button type="button" onClick={() => go(i)} aria-label={name} aria-current={i === step ? 'step' : undefined}>{i + 1}</button>
                </li>
              ))}
            </ol>
            <div className="caption" aria-live="polite">
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </div>
          <div className="mock" aria-hidden="true">
            <div className="bar" dir="ltr"><i /><i /><i /><span>{b.files[platform][step]}</span></div>
            <div className="screen" key={`${platform}-${step}`}>
              <Screen step={step} platform={platform} b={b} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
