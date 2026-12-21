import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initMenu() {
  const section = document.querySelector('#carta');
  const title = document.querySelector('[data-menu-title]');
  const rows = gsap.utils.toArray('[data-menu-row]');
  if (!section || rows.length === 0) return;

  const reduced = prefersReducedMotion();

  if (!reduced) {
    document.fonts.ready.then(() => {
      const split = splitText(title, { types: 'lines, words' });
      if (split?.words) {
        gsap.set(split.words, { yPercent: 110 });
        gsap.to(split.words, {
          yPercent: 0,
          stagger: 0.05,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: title, start: 'top 80%' },
        });
      }
      ScrollTrigger.refresh();
    });

    ScrollTrigger.batch(rows, {
      start: 'top 88%',
      onEnter: (els) =>
        gsap.from(els, {
          y: 36,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.07,
          ease: 'power3.out',
          overwrite: true,
        }),
    });
  }

  // Hover image follow
  const hoverImg = document.createElement('img');
  hoverImg.className = 'menu-row__hover-image';
  hoverImg.alt = '';
  hoverImg.setAttribute('aria-hidden', 'true');
  document.body.appendChild(hoverImg);

  const xTo = gsap.quickTo(hoverImg, 'x', { duration: 0.5, ease: 'power3.out' });
  const yTo = gsap.quickTo(hoverImg, 'y', { duration: 0.5, ease: 'power3.out' });
  let activeRow = null;

  function showImage(row) {
    if (reduced) return;
    const url = row.dataset.image;
    if (!url) return;
    if (activeRow !== row) {
      activeRow = row;
      hoverImg.src = url;
    }
    gsap.to(hoverImg, {
      clipPath: 'inset(0% 0 0 0)',
      duration: 0.65,
      ease: 'expo.out',
      overwrite: true,
    });
  }

  function hideImage() {
    activeRow = null;
    gsap.to(hoverImg, {
      clipPath: 'inset(100% 0 0 0)',
      duration: 0.4,
      ease: 'power3.in',
      overwrite: true,
    });
  }

  window.addEventListener('pointermove', (e) => {
    xTo(e.clientX - 140);
    yTo(e.clientY - 180);
  });

  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => showImage(row));
    row.addEventListener('pointerleave', hideImage);
    row.tabIndex = 0;
    row.addEventListener('focus', () => showImage(row));
    row.addEventListener('blur', hideImage);
  });

  gsap.set(hoverImg, { clipPath: 'inset(100% 0 0 0)' });
}
