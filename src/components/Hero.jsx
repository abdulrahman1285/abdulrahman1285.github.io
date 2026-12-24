import { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion, finePointer } from '../gsap.js';
import { contact, showProjects } from '../data.js';
import Magnetic from './Magnetic.jsx';

const badges = ['React', 'سلة', 'PHP', 'WP', 'JS', 'زد'];

export default function Hero({ t, ready }) {
  const root = useRef(null);
  const h = t.hero;

  useGSAP(() => {
    if (reducedMotion) { root.current.querySelector('.role').textContent = h.roles[0]; return; }
    if (!ready) { gsap.set('.hero-inner, .visual', { autoAlpha: 0 }); return; }
    gsap.set('.hero-inner, .visual', { autoAlpha: 1 });
    const intro = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.1 } })
      .from('.name .word > span', { yPercent: 115, rotate: 8, stagger: 0.12 })
      .from('.hello, .role-line, .intro, .cta > *', { y: 30, opacity: 0, stagger: 0.08 }, 0.25)
      .from('.photo', { y: 120, opacity: 0, scale: 0.9, duration: 1.4 }, 0.1)
      .from('.halo', { scale: 0, rotate: -120, duration: 1.5 }, 0.2)
      .from('.orbit', { scale: 0, duration: 1.5 }, 0.3)
      .from('.badge', { scale: 0, ease: 'back.out(2)', stagger: 0.08 }, 0.7)
      .from('.chip', { opacity: 0, scale: 0.6, stagger: 0.15 }, 0.9);

    // دخول الواجهة بيتعاد لما الزائر يرجع لأول الصفحة
    ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom 20%', onLeave: () => intro.pause(0), onEnterBack: () => intro.restart() });

    // الوظيفة بتتكتب حرف حرف وبعدين تتمسح (التشكيل بيفضل مع حرفه)
    const role = root.current.querySelector('.role');
    const roles = gsap.timeline({ repeat: -1, delay: 0.6 });
    h.roles.forEach((r) => {
      const chars = r.match(/\P{M}\p{M}*/gu);
      const typed = { n: 0 };
      const show = () => { role.textContent = chars.slice(0, Math.round(typed.n)).join(''); };
      roles
        .fromTo(typed, { n: 0 }, { n: chars.length, duration: chars.length * 0.07, ease: 'none', onUpdate: show, immediateRender: false })
        .fromTo(typed, { n: chars.length }, { n: 0, duration: chars.length * 0.035, ease: 'none', onUpdate: show, immediateRender: false }, '+=1.8')
        .to({}, { duration: 0.3 });
    });

    gsap.fromTo('.orbit', { rotation: 0 }, { rotation: 360, duration: 28, ease: 'none', repeat: -1 });
    gsap.fromTo('.badge span', { rotation: 0 }, { rotation: -360, duration: 28, ease: 'none', repeat: -1 });
    gsap.to('.chip', { y: -14, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.5 });
    gsap.to('.visual', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-inner', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'center center', end: 'bottom top', scrub: true } });

    if (!finePointer) return;
    const layers = gsap.utils.toArray('[data-depth]').map((el) => ({
      d: +el.dataset.depth,
      x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
    }));
    const move = (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      layers.forEach((l) => { l.x(nx * l.d); l.y(ny * l.d); });
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, { scope: root, dependencies: [ready], revertOnUpdate: true });

  return (
    <section className="hero" id="home" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-inner">
          <p className="hello"><span className="dot" />{h.available}</p>
          <h1 className="name">
            <small className="word"><span>{h.hello}</span></small>
            <span className="word"><span>{h.first}</span></span>
            <span className="word accent"><span>{h.last}</span></span>
          </h1>
          <p className="role-line" aria-label={h.roles.join(', ')}><i dir="ltr">&gt;</i> <span className="role" aria-hidden="true" /><b className="caret" /></p>
          <p className="intro">{h.intro}</p>
          <div className="cta">
            <Magnetic className="btn primary" href={showProjects ? '#projects' : '#contact'}>{showProjects ? h.work : h.start}</Magnetic>
            <Magnetic className="btn" href={contact.cv} download>{h.cv} ↓</Magnetic>
          </div>
        </div>
        <div className="visual">
          <div className="halo" data-depth="-20" />
          <div className="orbit">
            {badges.map((b, i) => (
              <div className="badge" key={b} style={{ '--a': `${(360 / badges.length) * i}deg` }}><span>{b}</span></div>
            ))}
          </div>
          <div className="photo" data-depth="16"><img src="./me.webp" alt={`${h.first} ${h.last}`} /></div>
          <pre className="chip chip-a" data-depth="44" dir="ltr"><em>const</em> dev = <b>'Barakat'</b>;</pre>
          <pre className="chip chip-b" data-depth="-36" dir="ltr">debit <b>===</b> credit <b>✓</b></pre>
        </div>
      </div>
      <a className="scroll-hint" href="#about">{h.scroll}<span /></a>
    </section>
  );
}
