import { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, reducedMotion } from '../gsap.js';
import { accSkills, contact, devSkills, tools } from '../data.js';
import Heading from './Heading.jsx';
import Magnetic from './Magnetic.jsx';
import OrderForm from './OrderForm.jsx';
import Icon from './Icon.jsx';
import GiantName from './GiantName.jsx';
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
    gsap.from('.editor code > div', { opacity: 0, x: -24, stagger: 0.12, scrollTrigger: { trigger: '.editor', start: 'top 80%' } });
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
          <div data-reveal>
            <div className="editor" dir="ltr">
              <div className="bar"><i /><i /><i /><span>abdulrahman.js</span></div>
              <code>
                <div><em>const</em> abdulrahman = {'{'}</div>
                <div>  role: <b>'Front-end & WordPress Developer'</b>,</div>
                <div>  also: <b>'Accountant'</b>,</div>
                <div>  city: <b>'El-Mahalla El-Kubra'</b>,</div>
                <div>  stack: [<b>'React'</b>, <b>'PHP'</b>, <b>'MySQL'</b>],</div>
                <div>  lovesCleanCode: <em>true</em>,</div>
                <div>  hire: () =&gt; <b>'let’s talk'</b></div>
                <div>{'};'}</div>
              </code>
            </div>
          </div>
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
    <div data-reveal>
      <div className="panel">
        <h3>{title}</h3>
        {items.map((s) => (
          <div className="skill" key={s.name} dir="ltr">
            <span>{s.name}</span>
            <div className="meter" role="img" aria-label={`${s.level} / 5`}>
              {[1, 2, 3, 4, 5].map((n) => <i key={n}>{n <= s.level && <b />}</i>)}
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
    // الخانات بتبدأ فاضية، وبتتملي صف ورا صف لما الكارت يدخل الشاشة
    gsap.utils.toArray('.panel').forEach((panel) => {
      const tl = gsap.timeline({ delay: 0.3, scrollTrigger: { trigger: panel, start: 'top 70%' } });
      panel.querySelectorAll('.meter').forEach((m, row) => {
        tl.fromTo(m.querySelectorAll('b'), { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: 'power1.inOut', stagger: 0.18 }, row * 0.15);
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
        <div className="tools">
          <span>{t.skills.tools}</span>
          {tools.map((x) => <b className="tool" key={x} dir="ltr">{x}</b>)}
        </div>
      </div>
    </section>
  );
}

export function Services({ t }) {
  const root = useRef(null);
  useReveal(root);
  // الضوء بيمشي ورا الماوس والظل بيتحرك في الاتجاه العكسي
  const spot = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--sx', `${(0.5 - x / r.width) * 44}px`);
    el.style.setProperty('--sy', `${(0.5 - y / r.height) * 44}px`);
  };
  return (
    <section className="section" id="services" ref={root}>
      <div className="wrap">
        <Heading kicker={t.services.kicker} title={t.services.title} ghost="SERVICES" />
        <div className="three">
          {t.services.items.map(([icon, title, body], i) => (
            <div key={title} data-reveal={i * 0.12}>
              <article className="service" onPointerMove={spot}>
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
          <div data-reveal="0.15">
            <OrderForm c={c} />
          </div>
        </div>
        <GiantName />
        <footer>© {new Date().getFullYear()} Abdulrahman Barakat — {t.footer}</footer>
      </div>
    </section>
  );
}
