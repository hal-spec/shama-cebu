import { useEffect, type RefObject } from 'react';

export const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** True when the inline head script allowed motion (html.motion-ready). Client only. */
export const motionReady = () => typeof document !== 'undefined' && document.documentElement.classList.contains('motion-ready');

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Motion allowed by the visitor and by <html data-motion>. */
export const motionAllowed = () =>
  typeof document !== 'undefined' && document.documentElement.dataset.motion !== 'off' && !prefersReducedMotion();

let revealObserver: IntersectionObserver | null = null;
function observer() {
  revealObserver ??= new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealObserver!.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        el.querySelectorAll('[data-reveal]').forEach(child => child.classList.add('is-in'));
        el.classList.add('is-in');
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  return revealObserver;
}

/**
 * Scroll reveal: the group's matching children fade up once, staggered, when the group
 * comes into view. A group taller than the screen is watched child by child instead
 * (it could never be 8% visible), without the stagger.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, childSelector = ':scope > *') {
  useEffect(() => {
    const group = ref.current;
    if (!group || !motionReady() || !('IntersectionObserver' in window)) return;
    const io = observer();
    const tall = group.getBoundingClientRect().height > window.innerHeight * 0.8;
    let i = 0;
    for (const child of group.querySelectorAll<HTMLElement>(childSelector)) {
      child.dataset.reveal = '';
      child.style.setProperty('--i', String(tall || child.hidden ? 0 : i++));
      if (tall) io.observe(child);
    }
    if (!tall) io.observe(group);
    return () => {
      io.unobserve(group);
      group.querySelectorAll(childSelector).forEach(child => io.unobserve(child));
    };
  }, [ref, childSelector]);
}
