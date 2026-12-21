import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initFooter() {
  const wordmark = document.querySelector('[data-footer-wordmark]');
  if (!wordmark) return;

  if (prefersReducedMotion()) return;

  document.fonts.ready.then(() => {
    const split = splitText(wordmark, { types: 'chars' });
    if (split?.chars) {
      gsap.set(split.chars, { yPercent: 105, opacity: 0 });
      gsap.to(split.chars, {
        yPercent: 0,
        opacity: 1,
        stagger: 0.04,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: wordmark, start: 'top 90%' },
      });
    }
    ScrollTrigger.refresh();
  });
}
