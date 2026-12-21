import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initManifesto() {
  const section = document.querySelector('#manifesto');
  const quote = document.querySelector('[data-manifesto-quote]');
  const panels = gsap.utils.toArray('[data-manifesto-panel]');

  if (!section) return;

  if (prefersReducedMotion()) {
    return;
  }

  document.fonts.ready.then(() => {
    const split = splitText(quote, { types: 'lines, words' });
    if (split?.words) gsap.set(split.words, { yPercent: 110 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'top 20%',
        scrub: 1,
      },
    });

    if (split?.words) {
      tl.to(split.words, { yPercent: 0, stagger: 0.025, ease: 'power2.out' }, 0);
    }

    panels.forEach((panel, i) => {
      gsap.from(panel, {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: panel,
          start: 'top 85%',
        },
        delay: i * 0.08,
      });
    });

    ScrollTrigger.refresh();
  });
}
