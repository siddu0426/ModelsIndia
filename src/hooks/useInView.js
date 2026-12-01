import { useEffect, useRef, useState } from 'react';

/**
 * Checks whether the user prefers reduced motion.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Observes an element entering the viewport once for fade-up animations.
 */
export function useInView({ threshold = 0.14, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, reducedMotion]);

  return [ref, reducedMotion || inView];
}

/**
 * Animates a numeric value from 0 to target when `active` becomes true.
 * Immediately returns `target` when prefers-reduced-motion is enabled.
 */
export function useCountUp(target, active, durationMs = 1400) {
  const reducedMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reducedMotion || !active) return;

    let rafId;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Ease-out cubic for restrained deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, durationMs, reducedMotion]);

  return reducedMotion ? target : count;
}
