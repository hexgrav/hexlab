import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js';
import { splitText } from '../lib/splitReveal.js';

export function initReservations() {
  const section = document.querySelector('#reservas');
  const title = document.querySelector('[data-reservas-title]');
  const fields = gsap.utils.toArray('#reservas .field');
  const submit = document.querySelector('[data-cta-submit]');
  if (!section) return;

  if (prefersReducedMotion()) return;

  document.fonts.ready.then(() => {
    const split = splitText(title, { types: 'lines, words' });
    if (split?.words) {
      gsap.set(split.words, { yPercent: 110 });
      gsap.to(split.words, {
        yPercent: 0,
        stagger: 0.05,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: title, start: 'top 80%' },
      });
    }
    ScrollTrigger.refresh();
  });

  gsap.from([...fields, submit].filter(Boolean), {
    y: 30,
    autoAlpha: 0,
    duration: 0.85,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: section, start: 'top 70%' },
  });

  if (submit) {
    submit.addEventListener('pointerenter', () => {
      gsap.to(submit, { backgroundColor: '#C9A876', color: '#3D2817', duration: 0.35, ease: 'power2.out' });
    });
    submit.addEventListener('pointerleave', () => {
      gsap.to(submit, { backgroundColor: '#3D2817', color: '#FAF5EE', duration: 0.35, ease: 'power2.out' });
    });
  }
}
