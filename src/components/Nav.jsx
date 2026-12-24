import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useGSAP, ScrollTrigger } from '../gsap.js';
import { contact } from '../data.js';
import ThemeButton from './ThemeButton.jsx';

// القسم اللي الزائر واقف فيه دلوقتي
export function currentSection(ids) {
  let now = 'home';
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) now = id;
  });
  return now;
}

// كبسولة عايمة: مفتوحة فوق، ومع النزول بتنكمش وتعرض اسم القسم ونسبة التقدم
export default function Nav({ t, lang, onSwitch }) {
  const root = useRef(null);
  const links = useRef(null);
  const [menu, setMenu] = useState(false);
  const [compact, setCompact] = useState(false);
  const [peek, setPeek] = useState(false);
  const [active, setActive] = useState('home');
  const [hover, setHover] = useState(null);
  const items = Object.entries(t.nav);

  useGSAP(() => {
    const ids = Object.keys(t.nav);
    const update = (s) => {
      root.current.style.setProperty('--p', s.progress);
      setCompact(s.scroll() > 200 && s.direction === 1);
      setActive(currentSection(ids));
    };
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update });
  }, { scope: root });

  // العلامة الدهبي بتتزحلق ورا اللينك النشط أو اللي عليه الماوس
  useLayoutEffect(() => {
    const place = () => {
      const box = links.current;
      const el = box.querySelector(`[data-id="${hover ?? active}"]`);
      box.style.setProperty('--on', el ? 1 : 0);
      if (!el) return;
      // المسافة من بداية الصف، لأن عرضه بيبقى صفر والكبسولة مقفولة
      const rtl = getComputedStyle(box).direction === 'rtl';
      const x = rtl ? el.offsetLeft + el.offsetWidth - box.offsetWidth : el.offsetLeft;
      box.style.setProperty('--x', `${x}px`);
      box.style.setProperty('--w', `${el.offsetWidth}px`);
    };
    place();
    document.fonts?.ready.then(() => links.current && place());
  }, [active, hover, lang]);

  // الهدر بيفتح لما الماوس ييجي على الكبسولة، ويفضل مفتوح لحد ما الماوس ينزل تحته.
  // مش معتمد على :hover لأن حركة تغيير الوضع وستارة اللغة بيضيّعوه
  useEffect(() => {
    if (!peek) return;
    const move = (e) => { if (e.clientY > root.current.getBoundingClientRect().bottom + 12) setPeek(false); };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [peek]);

  useEffect(() => {
    if (!menu) return;
    const main = document.querySelector('main');
    const wide = window.matchMedia('(min-width: 901px)');
    const shut = () => setMenu(false);
    const key = (e) => { if (e.key === 'Escape') shut(); };
    main.inert = true;
    document.documentElement.classList.add('locked');
    window.addEventListener('keydown', key);
    wide.addEventListener('change', shut);
    return () => {
      main.inert = false;
      document.documentElement.classList.remove('locked');
      window.removeEventListener('keydown', key);
      wide.removeEventListener('change', shut);
    };
  }, [menu]);

  // على الكمبيوتر بتفتح الكبسولة، وعلى الموبايل بتفتح القايمة
  const press = () => {
    if (window.matchMedia('(min-width: 901px)').matches) setCompact(false);
    else setMenu(!menu);
  };

  return (
    <header className={`nav${compact && !menu && !peek ? ' compact' : ''}${menu ? ' menu-open' : ''}`} ref={root}>
      <a href="#home" className="logo" dir="ltr" onClick={() => setMenu(false)}>&lt;Barakat<span>/&gt;</span></a>

      <div className="island" onPointerEnter={(e) => { if (e.pointerType !== 'touch') setPeek(true); }}>
        <button type="button" className="now" onClick={press} aria-label={t.menu} aria-expanded={menu}>
          <svg className="ring" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="12" /><circle className="fill" cx="14" cy="14" r="12" pathLength="1" />
            <path d="M9.500 11.500h9M9.500 16.500h9" />
          </svg>
          <span className="now-label" key={active}>{t.nav[active] ?? t.menu}</span>
        </button>
        <div className="links-box">
          <nav className="links" ref={links} onPointerLeave={() => setHover(null)}>
            <i className="glider" aria-hidden="true" />
            {items.map(([id, label]) => (
              <a key={id} data-id={id} href={`#${id}`} className={id === (hover ?? active) ? 'on' : ''}
                aria-current={id === active ? 'true' : undefined} onPointerEnter={() => setHover(id)}>{label}</a>
            ))}
          </nav>
        </div>
      </div>

      <div className="nav-end">
      <ThemeButton labels={t.theme} />
      <button type="button" className={`lang ${lang}`} dir="ltr" onClick={() => { setMenu(false); onSwitch(); }} aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}>
        <i className="knob" aria-hidden="true" /><span>ع</span><span>EN</span>
      </button>
      </div>

      <div className="menu" inert={!menu}>
        <nav>
          {items.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={id === active ? 'on' : ''} style={{ '--i': i }} onClick={() => setMenu(false)}>
              <small>{String(i + 1).padStart(2, '0')}</small>{label}
            </a>
          ))}
        </nav>
        <ThemeButton labels={t.theme} className="theme menu-theme" />
        <a className="menu-mail" href={`mailto:${contact.email}`} dir="ltr">{contact.email}</a>
      </div>
    </header>
  );
}
