import { useEffect, useState } from 'react';
import { currentTheme, toggleTheme } from '../theme.js';

// زرار الشمس والقمر
export default function ThemeButton({ labels, className = 'theme' }) {
  const [theme, setTheme] = useState(currentTheme);
  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    window.addEventListener('themechange', sync);
    return () => window.removeEventListener('themechange', sync);
  }, []);
  const label = labels[theme];
  return (
    <button type="button" className={className} onClick={(e) => toggleTheme(e.currentTarget)} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g className="rays"><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" /></g>
        <path className="moon" d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
        <circle className="sun" cx="12" cy="12" r="4.500" />
      </svg>
    </button>
  );
}
