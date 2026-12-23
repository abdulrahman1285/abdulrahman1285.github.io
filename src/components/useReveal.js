import { gsap, useGSAP, reducedMotion } from '../gsap.js';

// حركات الدخول المشتركة لأي سكشن
export function useReveal(scope) {
  useGSAP(() => {
    if (reducedMotion) return;
    const q = gsap.utils.selector(scope);
    q('.heading').forEach((h) => {
      gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 85%' } })
        .from(h.querySelector('.kicker'), { opacity: 0, x: 30, duration: 0.5 })
        .from(h.querySelectorAll('.word > span'), { yPercent: 115, duration: 0.9, ease: 'expo.out', stagger: 0.07 }, 0.1);
    });
    // كلمة كبيرة مفرّغة بتعدّي ورا العنوان مع السكرول
    q('.ghost').forEach((g) => {
      gsap.fromTo(g, { xPercent: -25 }, { xPercent: 25, ease: 'none', scrollTrigger: { trigger: g.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });
    q('[data-reveal]').forEach((el) => {
      gsap.from(el, { y: 80, opacity: 0, rotateX: -30, scale: 0.92, transformPerspective: 900, duration: 1, ease: 'expo.out', delay: +el.dataset.reveal || 0,
        scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
  }, { scope });
}
