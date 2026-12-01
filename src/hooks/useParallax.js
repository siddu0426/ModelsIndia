import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './useInView';

/**
 * Returns a gentle vertical offset in pixels based on scroll position
 * for subtle hero background parallax. Returns 0 under reduced motion.
 */
export function useParallax(speed = 0.22, maxOffset = 120) {
  const reducedMotion = usePrefersReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let ticking = false;
    const update = () => {
      const y = Math.min(window.scrollY * speed, maxOffset);
      setOffset(y);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed, maxOffset, reducedMotion]);

  return reducedMotion ? 0 : offset;
}
