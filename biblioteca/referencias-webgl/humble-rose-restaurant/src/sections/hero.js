import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText, registerResizeRevert } from '../lib/splitReveal.js';

export function initHero() {
  const title = document.querySelector('[data-hero-title]');
  const eyebrow = document.querySelector('[data-eyebrow]');
  const kicker = document.querySelector('[data-hero-kicker]');
  const sub = document.querySelector('[data-hero-sub]');
  const cta = document.querySelector('[data-hero-cta]');
  const wordmark = document.querySelector('[data-wordmark]');

  if (prefersReducedMotion()) {
    gsap.set([title, eyebrow, kicker, sub, cta], { opacity: 1, y: 0 });
    return;
  }

  function setup() {
    const split = splitText(title, { types: 'lines, words' });
    if (!split || !split.words) return;

    gsap.set(split.words, { yPercent: 110 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(eyebrow, { opacity: 1, y: 0, duration: 0.6 }, 0)
      .to(
        split.words,
        { yPercent: 0, duration: 1, stagger: 0.045 },
        0.15
      )
      .from(kicker, { opacity: 0, y: 24, duration: 0.7 }, '-=0.5')
      .from(sub, { opacity: 0, y: 18, duration: 0.7 }, '-=0.4')
      .from(cta, { opacity: 0, y: 16, duration: 0.6 }, '-=0.4');
  }

  gsap.set(eyebrow, { opacity: 0, y: 12 });

  document.fonts.ready.then(() => {
    setup();
    registerResizeRevert(title, () => {
      const newSplit = splitText(title, { types: 'lines, words' });
      if (newSplit?.words) gsap.set(newSplit.words, { yPercent: 0 });
    });
    ScrollTrigger.refresh();
  });

  if (wordmark) {
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: '+=500',
      scrub: 0.5,
      onUpdate: (self) => {
        gsap.to(wordmark, {
          opacity: 1 - self.progress * 0.7,
          y: -self.progress * 6,
          duration: 0.1,
          overwrite: true,
        });
      },
    });
  }
}
