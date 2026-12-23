import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

// كل أنيميشن بتتعاد مع كل رجوع للقسم: دخول، خروج من فوق، رجوع من تحت، خروج من تحت
// لو عايزها تشتغل مرة واحدة بس: 'play none none none'
ScrollTrigger.defaults({ toggleActions: 'restart reset restart reverse' });

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
export { gsap, useGSAP, ScrollTrigger };
