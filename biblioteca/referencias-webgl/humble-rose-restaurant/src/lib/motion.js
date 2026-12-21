import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const mm = gsap.matchMedia();

export const desktopQuery = '(min-width: 781px) and (prefers-reduced-motion: no-preference)';
export const motionQuery = '(prefers-reduced-motion: no-preference)';
export const reducedQuery = '(prefers-reduced-motion: reduce)';

export { gsap, ScrollTrigger };
