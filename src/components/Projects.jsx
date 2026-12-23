import { useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { contact } from '../data.js';
import { projects, shortUrl } from '../projects.js';
import Heading from './Heading.jsx';
import Magnetic from './Magnetic.jsx';
import { useReveal } from './useReveal.js';

const SIDE = 2; // كام مشروع يبان على كل ناحية

// معرض ثلاثي الأبعاد: مشروع كبير في النص والباقي وراه. مناسب لمئات المشاريع
export default function Projects({ t, lang, onOpen }) {
  const root = useRef(null);
  const drag = useRef(null);
  const swiped = useRef(false);
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const p = t.projects;
  const list = projects.filter((x) => filter === 'all' || x.type === filter);
  const n = list.length;
  const current = list[index];
  const rtl = lang === 'ar';
  useReveal(root);

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.show-info > *', { y: 30, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.show-info', start: 'top 95%' } });
  }, { scope: root, dependencies: [filter, index], revertOnUpdate: true });

  useGSAP(() => {
    if (reducedMotion) return;
    gsap.from('.showcase', { y: 100, scale: 0.85, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.showcase', start: 'top 88%' } });
  }, { scope: root });

  const go = (step) => n && setIndex((i) => (i + step + n) % n);
  const pick = (id) => { setFilter(id); setIndex(0); };

  // المسافة من المشروع اللي في النص (بتلف من الآخر للأول)
  const offset = (i) => {
    let o = i - index;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  // السحب بالماوس أو بالصباع
  const down = (e) => { drag.current = e.clientX; swiped.current = false; };
  const up = (e) => {
    if (drag.current === null) return;
    const dx = e.clientX - drag.current;
    drag.current = null;
    if (Math.abs(dx) < 50) return;
    swiped.current = true;
    go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
  };
  const click = (i) => {
    if (swiped.current) { swiped.current = false; return; }
    if (i === index) onOpen(projects.indexOf(list[i]));
    else setIndex(i);
  };
  const keys = (e) => {
    if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
  };

  return (
    <section className="section" id="projects" ref={root}>
      <div className="wrap">
        <Heading kicker={p.kicker} title={p.title} ghost="WORK" />
        <div className="tabs" role="group">
          {Object.entries(p.filters).map(([id, label]) => (
            <button type="button" key={id} className={id === filter ? 'active' : ''} aria-pressed={id === filter} onClick={() => pick(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="showcase" style={{ '--c': current?.color ?? '#5b7c99' }} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current = null; }} onKeyDown={keys}>
        {n === 0 ? (
          <div className="slide empty" key={filter}>
            <strong dir="ltr">{p.counts[filter]}</strong>
            <p>{p.soon}</p>
            <Magnetic className="btn primary" href={contact.whatsapp} target="_blank" rel="noreferrer">{p.ask}</Magnetic>
          </div>
        ) : list.map((x, i) => {
          const o = offset(i);
          if (Math.abs(o) > SIDE) return null;
          const a = Math.abs(o);
          const dir = rtl ? -1 : 1;
          return (
            <button
              type="button" key={x.id} className={o === 0 ? 'slide front' : 'slide'} onClick={() => click(i)}
              tabIndex={o === 0 ? 0 : -1} aria-hidden={o !== 0} aria-label={`${p.open}: ${x.name}`}
              style={{
                '--c': x.color, zIndex: 10 - a, opacity: [1, 0.55, 0.22][a],
                transform: `translateX(${o * dir * 56}%) scale(${1 - a * 0.18}) rotateY(${-o * dir * 34}deg)`,
              }}
            >
              <span className="bar" dir="ltr"><i /><i /><i /><span>{shortUrl(x.url)}</span></span>
              <span className="shot">
                {x.image ? <img src={x.image} alt="" draggable="false" loading="lazy" /> : <span className="cover">{x.name.slice(0, 1)}</span>}
                <span className="play">▶ {p.open}</span>
              </span>
            </button>
          );
        })}
      </div>

      {current && (
        <div className="wrap">
          <div className="show-info" aria-live="polite">
            <span className="index" style={{ color: current.color }}>{p.filters[current.type]}</span>
            <h3 dir="auto">{current.name}</h3>
            {current[lang] && <p>{current[lang]}</p>}
          </div>
          <div className="controls" onKeyDown={keys}>
            <button type="button" className="arrow" onClick={() => go(-1)} aria-label={t.preview.prev}>{rtl ? '→' : '←'}</button>
            <Magnetic as="button" type="button" className="btn primary" onClick={() => onOpen(projects.indexOf(current))}>▶ {p.open}</Magnetic>
            <button type="button" className="arrow" onClick={() => go(1)} aria-label={t.preview.next}>{rtl ? '←' : '→'}</button>
          </div>
          <div className="counter" dir="ltr">
            <b>{String(index + 1).padStart(2, '0')}</b>
            <span><i style={{ width: `${((index + 1) / n) * 100}%` }} /></span>
            {String(n).padStart(2, '0')}
          </div>
        </div>
      )}
    </section>
  );
}
