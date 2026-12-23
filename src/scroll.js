import Lenis from 'lenis';
import { gsap, ScrollTrigger, reducedMotion } from './gsap.js';

const root = document.documentElement;

// سكرول ناعم للماوس. اللمس على الموبايل بيفضل طبيعي، واللي مقفّل الحركة من جهازه مش بيشتغل عنده
// lerp: كل ما يقل السكرول ينعم أكتر ويتأخر أكتر ورا الماوس
const lenis = reducedMotion ? null : new Lenis({
  lerp: 0.13,
  autoRaf: false,
  prevent: () => root.classList.contains('locked'), // المعاينة أو القايمة مفتوحة
});

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(() => lenis.raf(performance.now()));
}

const easeInOut = gsap.parseEase('power3.inOut');

// بيتزحلق لمكان في الصفحة، وبيقف لو الزائر حرّك السكرول بنفسه. onEnd بتشتغل في الحالتين
export function glide(y, { duration = 1.2, onEnd } = {}) {
  if (!lenis) { window.scrollTo(0, y); onEnd?.(); return; }
  let off;
  const end = () => { off(); onEnd?.(); };
  off = lenis.on('virtual-scroll', end);
  lenis.scrollTo(y, { duration, easing: easeInOut, onComplete: end });
}

// نقلة فورية من غير حركة
export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}

export function glideToSection(id) {
  const el = document.getElementById(id);
  if (el) glide(id === 'home' ? 0 : Math.min(ScrollTrigger.maxScroll(window), el.getBoundingClientRect().top + scrollY));
}

// كل لينك لقسم جوه الصفحة. الضغط من الكيبورد (detail = 0) بيفضل على سلوك المتصفح عشان التركيز يتنقل
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!lenis || !a || e.defaultPrevented || e.detail === 0 || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const id = a.getAttribute('href').slice(1);
  if (!document.getElementById(id)) return;
  e.preventDefault();
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  glideToSection(id);
});
