import SplitType from 'split-type';
import { ScrollTrigger } from './motion.js';

const splits = new WeakMap();

export function splitText(target, options = {}) {
  if (!target) return null;
  const defaults = { types: 'lines, words', tagName: 'span' };
  const split = new SplitType(target, { ...defaults, ...options });
  splits.set(target, split);

  if (split.words) split.words.forEach((w) => (w.style.display = 'inline-block'));
  if (split.chars) split.chars.forEach((c) => (c.style.display = 'inline-block'));
  if (split.lines) split.lines.forEach((l) => (l.style.overflow = 'hidden'));

  if (typeof target.textContent === 'string' && !target.hasAttribute('aria-label')) {
    target.setAttribute('aria-label', target.textContent.trim());
  }
  if (split.chars) split.chars.forEach((c) => c.setAttribute('aria-hidden', 'true'));
  if (split.words) split.words.forEach((w) => w.setAttribute('aria-hidden', 'true'));

  return split;
}

export function revertSplit(target) {
  const split = splits.get(target);
  if (split) split.revert();
  splits.delete(target);
}

let resizeBound = false;
const resizeTargets = new Set();

export function registerResizeRevert(target, resplit) {
  resizeTargets.add({ target, resplit });
  if (resizeBound) return;
  resizeBound = true;

  let timeout;
  window.addEventListener('resize', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      resizeTargets.forEach(({ target, resplit }) => {
        revertSplit(target);
        resplit();
      });
      ScrollTrigger.refresh();
    }, 200);
  });
}
