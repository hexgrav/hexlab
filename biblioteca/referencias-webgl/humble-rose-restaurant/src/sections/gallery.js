import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initGallery() {
  const section = document.querySelector('#galeria');
  const title = document.querySelector('[data-gallery-title]');
  const tiles = gsap.utils.toArray('[data-gallery-tile]');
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
        scrollTrigger: { trigger: title, start: 'top 82%' },
      });
    }
    ScrollTrigger.refresh();
  });

  ScrollTrigger.batch(tiles, {
    start: 'top 88%',
    onEnter: (els) =>
      gsap.from(els, {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        overwrite: true,
      }),
  });

  tiles.forEach((tile) => {
    const img = tile.querySelector('img');
    if (!img) return;
    gsap.fromTo(
      img,
      { scale: 1.12 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: tile,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}
