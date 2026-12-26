import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../gsap.js';
import { accSkills, contact, devSkills } from '../data.js';
import Heading from './Heading.jsx';
import Magnetic from './Magnetic.jsx';
import OrderForm from './OrderForm.jsx';
import Icon from './Icon.jsx';
import GiantName from './GiantName.jsx';
import Tools from './Tools.jsx';
import CodeWindow from './CodeWindow.jsx';
import { tilt } from './tilt.js';
import { useReveal } from './useReveal.js';

const words = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'GSAP', 'PHP', 'MySQL', 'Python', 'Tailwind', 'Salla', 'Zid', 'WordPress', 'ERP', 'QuickBooks'];

export function Marquee() {
  const root = useRef(null);
  useGSAP(() => {
    if (reducedMotion) return;
    const tweens = gsap.utils.toArray('.track').map((el, i) =>
      gsap.fromTo(el, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 26, ease: 'none', repeat: -1 }));
    // السرعة بتزيد مع سرعة السكرول
    ScrollTrigger.create({
      onUpdate: (s) => {
        const boost = 1 + Math.min(Math.abs(s.getVelocity()) / 250, 6);
        tweens.forEach((tw) => gsap.fromTo(tw, { timeScale: boost }, { timeScale: 1, duration: 1, overwrite: true }));
      },
    });
  }, { scope: root });

  const row = [...words, ...words];
  return (
    <div className="marquee" ref={root} dir="ltr" aria-hidden="true">
      {[0, 1].map((n) => (
        <div className={`ribbon r${n}`} key={n}>
          <div className="track">{row.map((w, i) => <span key={i}>{w} <b>✦</b></span>)}</div>
        </div>
      ))}
    </div>
  );
}

export function About({ t }) {
  const root = useRef(null);
  const a = t.about;
  const stats = [[200, '+'], [70, '+'], [devSkills.length], [6]];
  useReveal(root);
  useGSAP(() => {
    if (reducedMotion) return;
    // الكلام بينوّر كلمة كلمة مع السكرول
    gsap.fromTo('.story span', { opacity: 0.12 }, { opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: '.story', start: 'top 82%', end: 'bottom 50%', scrub: true } });
    gsap.utils.toArray('.num').forEach((el) => {
      gsap.from(el, { textContent: 0, duration: 1.6, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
  }, { scope: root });

  return (
    <section className="section" id="about" ref={root}>
      <div className="wrap">
        <Heading kicker={a.kicker} title={a.title} ghost="ABOUT" />
        <div className="about-grid">
          <p className="story">{a.body.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
          <CodeWindow />
        </div>
        <div className="stats">
          {a.stats.map((label, i) => (
            <div className="stat" key={label} data-reveal={i * 0.08}>
              <strong dir="ltr"><span className="num">{stats[i][0]}</span>{stats[i][1]}</strong><span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillList({ title, items }) {
  return (
    <div className="deal wide" {...tilt}>
      <div className="panel">
        <h3>{title}</h3>
        {items.map((s) => (
          <div className="skill" key={s.name} dir="ltr">
            <span>{s.name}</span>
            <div className="meter" role="img" aria-label={`${s.level} / 5`}>
              {[1, 2, 3, 4, 5].map((n) => <i key={n} style={{ '--n': n - 1 }}>{n <= s.level && <b />}</i>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills({ t }) {
  const root = useRef(null);
  useReveal(root);
  useGSAP(() => {
    if (reducedMotion) return;
    // الكارتين بيتفتحوا زي كتاب، وبعدها الصفوف بتدخل والخانات بتتشحن واحدة ورا التانية
    const now = { immediateRender: true };
    const fill = (tl, page, at) => page.querySelectorAll('.skill').forEach((row, n) => {
      const t = at + n * 0.09;
      tl.fromTo(row, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', ...now }, t);
      row.querySelectorAll('.meter i').forEach((cell, c) => {
        tl.fromTo(cell, { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: 'back.out(3)', ...now }, t + 0.1 + c * 0.05);
        if (cell.firstElementChild) tl.fromTo(cell.firstElementChild, { scaleX: 0 }, { scaleX: 1, duration: 0.22, ease: 'power1.inOut', ...now }, t + 0.45 + c * 0.13);
      });
    });
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 901px)', () => {
      const box = root.current.querySelector('.two');
      const rtl = getComputedStyle(box).direction === 'rtl';
      const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 70%' } });
      box.querySelectorAll('.deal').forEach((page, i) => {
        const left = (i === 0) !== rtl;
        tl.fromTo(page, { opacity: 0, rotateY: left ? 95 : -95, transformPerspective: 1600, transformOrigin: left ? '100% 50%' : '0% 50%' },
          { opacity: 1, rotateY: 0, duration: 1.1, ease: 'back.out(1.2)', clearProps: 'transform', ...now }, 0.05);
        fill(tl, page, 0.5);
      });
    });
    mm.add('(max-width: 900px)', () => {
      root.current.querySelectorAll('.two .deal').forEach((page) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: page, start: 'top 82%' } });
        tl.fromTo(page, { opacity: 0, rotateX: -70, transformPerspective: 1000, transformOrigin: '50% 0%' },
          { opacity: 1, rotateX: 0, duration: 0.8, ease: 'back.out(1.3)', clearProps: 'transform', ...now }, 0);
        fill(tl, page, 0.3);
      });
    });
    gsap.from('.tool', { scale: 0, rotate: () => gsap.utils.random(-40, 40), stagger: 0.08, ease: 'back.out(2)', scrollTrigger: { trigger: '.tools', start: 'top 90%' } });
  }, { scope: root });

  return (
    <section className="section" id="skills" ref={root}>
      <div className="wrap">
        <Heading kicker={t.skills.kicker} title={t.skills.title} ghost="SKILLS" />
        <div className="two">
          <SkillList title={t.skills.dev} items={devSkills} />
          <SkillList title={t.skills.acc} items={accSkills} />
        </div>
        <Tools label={t.skills.tools} />
      </div>
    </section>
  );
}

export function Services({ t }) {
  const root = useRef(null);
  useReveal(root);

  // الكروت بتبدأ رصّة في النص وبتتوزّع على أماكنها، والأيقونة بتترسم لما الكارت يوصل
  useGSAP(() => {
    if (reducedMotion) return;
    const mm = gsap.matchMedia(root);
    const draw = (tl, el, at) => el.querySelectorAll('.line-icon path').forEach((path, n) =>
      tl.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', immediateRender: true }, at + n * 0.12));
    mm.add('(min-width: 701px)', () => {
      const cards = gsap.utils.toArray('.deal');
      const box = root.current.querySelector('.three');
      const mid = (cards.length - 1) / 2;
      const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 70%', invalidateOnRefresh: true } });
      cards.forEach((el, i) => {
        const at = 0.35 + i * 0.12;
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: true }, i * 0.04);
        tl.fromTo(el, {
          x: () => box.offsetLeft + box.offsetWidth / 2 - el.offsetLeft - el.offsetWidth / 2,
          y: () => box.offsetTop + box.offsetHeight / 2 - el.offsetTop - el.offsetHeight / 2,
          rotate: (i - mid) * 5, scale: 0.82, zIndex: cards.length - i,
        }, { x: 0, y: 0, rotate: 0, scale: 1, duration: 1, ease: 'back.out(1.15)', immediateRender: true }, at);
        draw(tl, el, at + 0.45);
      });
    });
    // على الموبايل الكروت تحت بعض، فكل كارت بيترمي في مكانه لوحده
    mm.add('(max-width: 700px)', () => {
      gsap.utils.toArray('.deal').forEach((el, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%' } })
          .fromTo(el.firstElementChild, { y: 90, rotate: i % 2 ? 7 : -7, scale: 0.86, opacity: 0 },
            { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.3)', clearProps: 'transform,opacity' });
        draw(tl, el, 0.35);
      });
    });
  }, { scope: root });

  return (
    <section className="section" id="services" ref={root}>
      <div className="wrap">
        <Heading kicker={t.services.kicker} title={t.services.title} ghost="SERVICES" />
        <div className="three">
          {t.services.items.map(([icon, title, body]) => (
            <div className="deal" key={title} {...tilt}>
              <article className="service">
                <Icon name={icon} />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ t }) {
  const root = useRef(null);
  const c = t.contact;
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* المتصفح منع النسخ */ }
  };

  return (
    <section className="section contact" id="contact" ref={root}>
      <div className="wrap">
        <Heading kicker={c.kicker} title={c.title} ghost="HELLO" />
        <div className="two">
          <div data-reveal>
            <div className="reach">
              <a className="big-mail" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
              <p>{c.place}</p>
              <p dir="ltr" className="phone">{contact.phone}</p>
              <div className="cta">
                <Magnetic as="button" type="button" className="btn" onClick={copy}>{copied ? c.copied : c.copy}</Magnetic>
                <Magnetic className="btn" href={`tel:${contact.phone}`}>{c.call}</Magnetic>
                <Magnetic className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</Magnetic>
              </div>
            </div>
          </div>
          <OrderForm c={c} />
        </div>
        <GiantName />
        <footer>© {new Date().getFullYear()} Abdulrahman Barakat — {t.footer}</footer>
      </div>
    </section>
  );
}
