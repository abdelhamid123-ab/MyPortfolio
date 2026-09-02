"use client";

import { useEffect } from "react";

/**
 * Animated number counter that counts up when the target enters view.
 * Used for the About facts (7+, 4, 2025).
 */
export function useCounter(
  ref: React.RefObject<HTMLElement | null>,
  target: number,
  duration = 1200
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const format = (n: number) =>
      target >= 1000 ? String(n).padStart(4, "0") : String(n);

    const animate = () => {
      const frames = 60;
      let frame = 0;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(Math.round(eased * target));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [target, duration, ref]);
}
