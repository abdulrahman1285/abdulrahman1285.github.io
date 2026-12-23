import Icon from './Icon.jsx';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP, reducedMotion } from '../gsap.js';
import { projects, shortUrl } from '../projects.js';

const devices = { desktop: 1280, tablet: 768, mobile: 390 };

// متصفح مصغر بيشغّل المشروع جوه البورتفوليو
export default function Preview({ t, lang, index, setIndex, onClose }) {
  const root = useRef(null);
  const stage = useRef(null);
  const closeBtn = useRef(null);
  const [device, setDevice] = useState('desktop');
  const [box, setBox] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const project = projects[index];
  const p = t.preview;

  const { contextSafe } = useGSAP(() => {
    if (reducedMotion) return;
    gsap.from(root.current, { opacity: 0, duration: 0.3 });
    gsap.from('.window', { scale: 0.7, y: 100, rotateX: 18, transformPerspective: 1200, duration: 0.8, ease: 'expo.out' });
  }, { scope: root });

  const close = contextSafe(() => {
    if (reducedMotion) { onClose(); return; }
    gsap.to(root.current.querySelector('.window'), { scale: 0.85, y: 60, duration: 0.25, ease: 'power2.in' });
    gsap.to(root.current, { opacity: 0, duration: 0.25, onComplete: onClose });
  });

  const go = (step) => { setLoading(true); setIndex((index + step + projects.length) % projects.length); };

  // المواقع التقيلة بتبان وهي بتكمّل تحميل بدل ما تستخبى ورا الـ loader
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(id);
  }, [index, reload]);

  const onKey = useRef(null);
  onKey.current = (e) => { if (e.key === 'Escape') close(); };

  useEffect(() => {
    const opener = document.activeElement;
    const key = (e) => onKey.current(e);
    const others = document.querySelectorAll('main, .nav, .wa-float, .to-top');
    others.forEach((el) => { el.inert = true; });
    document.documentElement.classList.add('locked');
    window.addEventListener('keydown', key);
    closeBtn.current.focus();
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(stage.current);
    return () => {
      ro.disconnect();
      window.removeEventListener('keydown', key);
      document.documentElement.classList.remove('locked');
      others.forEach((el) => { el.inert = false; });
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  // وضع الكمبيوتر: لو الشاشة كبيرة بنعرض الموقع بعرض 1280 ونصغّره على المساحة
  let frame = null;
  if (box) {
    let width = devices[device];
    if (device === 'desktop') width = box.w > 700 ? Math.max(box.w, devices.desktop) : box.w;
    const scale = Math.min(1, box.w / width);
    frame = { width, height: box.h / scale, transform: `translateX(-50%) scale(${scale})` };
  }

  return (
    <div className="preview" ref={root} role="dialog" aria-modal="true" aria-label={project.name} onClick={(e) => e.target === root.current && close()}>
      <div className="window">
        <div className="window-bar" dir="ltr">
          <div className="lights">
            <button ref={closeBtn} onClick={close} title={p.close} aria-label={p.close}>✕</button>
            <button onClick={() => { setLoading(true); setReload(reload + 1); }} title={p.reload} aria-label={p.reload}>↻</button>
          </div>
          <div className="address"><Icon name="lock" />{shortUrl(project.url)}</div>
          <div className="devices">
            {Object.keys(devices).map((d) => (
              <button key={d} className={d === device ? 'active' : ''} aria-pressed={d === device} onClick={() => setDevice(d)}>{p[d]}</button>
            ))}
          </div>
          <a href={project.url} target="_blank" rel="noreferrer" title={p.external} aria-label={p.external}>↗</a>
        </div>
        <div className="stage" ref={stage}>
          {frame && project.embed && (
            <iframe key={`${project.id}-${reload}`} src={project.url} title={project.name} style={frame} onLoad={() => setLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
          )}
          {!project.embed && (
            <div className="loader">{project.image && <img src={project.image} alt="" />}{p.blocked}<a className="btn primary" href={project.url} target="_blank" rel="noreferrer">{p.external} ↗</a></div>
          )}
          {project.embed && loading && <div className="loader"><div className="spinner" />{p.loading}</div>}
        </div>
        <div className="window-foot">
          <button onClick={() => go(-1)}>{lang === 'ar' ? '→' : '←'} {p.prev}</button>
          <strong dir="ltr">{project.name} <small>{index + 1}/{projects.length}</small></strong>
          <button onClick={() => go(1)}>{p.next} {lang === 'ar' ? '←' : '→'}</button>
        </div>
      </div>
    </div>
  );
}
