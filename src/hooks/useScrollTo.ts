import { useCallback } from 'react';

/** Offset-aware smooth scroll using native browser scrolling (respects reduced motion). */
export function useScrollTo() {
  return useCallback((target: string | number, offset = 0) => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

    if (typeof target === 'number') {
      window.scrollTo({ top: target + offset, behavior });
      return;
    }

    const el = document.querySelector(target);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior });
  }, []);
}
