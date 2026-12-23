import { reducedMotion } from './gsap.js';

const root = document.documentElement;

export const currentTheme = () => (root.dataset.theme === 'light' ? 'light' : 'dark');
// لون من ألوان الثيم الحالي، للحاجات اللي بتترسم بالـ JS
export const themeColor = (name) => getComputedStyle(root).getPropertyValue(name).trim();

function apply(theme) {
  if (theme === 'light') root.dataset.theme = 'light';
  else delete root.dataset.theme;
  try { localStorage.setItem('theme', theme); } catch { /* التخزين مقفول */ }
  window.dispatchEvent(new Event('themechange'));
}

// الثيم الجديد بيفتح كدايرة من مكان الزرار
export function toggleTheme(button) {
  const theme = currentTheme() === 'light' ? 'dark' : 'light';
  if (reducedMotion || !document.startViewTransition) { apply(theme); return; }
  const r = button.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.classList.add('theming');
  const change = document.startViewTransition(() => apply(theme));
  change.ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${size}px at ${x}px ${y}px)`] },
    { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
  )).catch(() => {});
  change.finished.finally(() => root.classList.remove('theming'));
}
