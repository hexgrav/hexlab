import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initChef() {
  const section = document.querySelector('#historia');
  const title = document.querySelector('[data-chef-title]');
  const portrait = document.querySelector('[data-parallax]');
  const divider = document.querySelector('[data-chef-divider]');
  if (!section) return;

  if (prefersReducedMotion()) return;

  document.fonts.ready.then(() => {
    const split = splitText(title, { types: 'lines, words' });
    if (split?.words) {
      gsap.set(split.words, { yPercent: 110 });
      gsap.to(split.words, {
        yPercent: 0,
        stagger: 0.04,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: title, start: 'top 80%' },
      });
    }
    ScrollTrigger.refresh();
  });

  if (portrait) {
    gsap.fromTo(
      portrait,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }

  if (divider) {
    gsap.to(divider, {
      strokeDashoffset: 0,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: divider, start: 'top 80%' },
    });
  }
}
