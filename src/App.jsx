import { useEffect, useState } from 'react';
import { ScrollTrigger, reducedMotion } from './gsap.js';
import { jumpTo } from './scroll.js';
import { showProjects, text } from './data.js';
import Preloader from './components/Preloader.jsx';
import CodeRain from './components/CodeRain.jsx';
import BuildShow from './components/BuildShow.jsx';
import ScrollRail from './components/ScrollRail.jsx';
import ToTop from './components/ToTop.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import Cursor from './components/Cursor.jsx';
import Nav, { currentSection } from './components/Nav.jsx';
import LangCurtain from './components/LangCurtain.jsx';
import Hero from './components/Hero.jsx';
import { About, Marquee, Skills, Services, Contact } from './components/Sections.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import Preview from './components/Preview.jsx';

function savedLang() {
  try { return localStorage.getItem('lang') === 'en' ? 'en' : 'ar'; } catch { return 'ar'; }
}

export default function App() {
  const [lang, setLang] = useState(savedLang);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(null); // رقم المشروع المفتوح
  const [nextLang, setNextLang] = useState(null); // اللغة اللي بنبدّل ليها والستارة مقفولة
  const t = text[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', lang); } catch { /* التخزين مقفول */ }
    const id = setTimeout(() => ScrollTrigger.refresh(), 100);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => clearTimeout(id);
  }, [lang]);

  // بنبدّل اللغة ونرجّع الزائر لنفس القسم اللي كان فيه
  const swap = (to) => {
    const section = currentSection(Object.keys(t.nav));
    jumpTo(0);
    setLang(to);
    if (section !== 'home') setTimeout(() => { ScrollTrigger.refresh(); document.getElementById(section)?.scrollIntoView(); }, 150);
  };
  const switchLang = () => {
    if (nextLang) return;
    const to = lang === 'ar' ? 'en' : 'ar';
    if (reducedMotion) swap(to);
    else setNextLang(to);
  };

  return (
    <>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <CodeRain />
      <Cursor />
      <Nav t={t} lang={lang} onSwitch={switchLang} />
      {nextLang && <LangCurtain from={nextLang === 'ar' ? 'en' : 'ar'} to={nextLang} onCovered={() => swap(nextLang)} onDone={() => setNextLang(null)} />}
      {/* key={lang} بيعيد بناء الأنيميشن مع تغيير اتجاه الصفحة */}
      <main key={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Hero t={t} ready={ready} />
        <Marquee />
        <About t={t} />
        <Skills t={t} />
        <Services t={t} />
        <BuildShow t={t} />
        {showProjects && <Projects t={t} lang={lang} onOpen={setOpen} />}
        <Journey t={t} />
        <Contact t={t} />
      </main>
      <ScrollRail t={t} />
      <ToTop t={t} />
      <WhatsAppFloat t={t} ready={ready} />
      {showProjects && open !== null && <Preview t={t} lang={lang} index={open} setIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
