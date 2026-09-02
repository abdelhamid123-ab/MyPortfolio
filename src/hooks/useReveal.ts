"use client";

import { useEffect, useRef } from "react";

/**
 * Observes [data-reveal] elements and adds `.is-inview` when they enter
 * the viewport. Mirrors the original vanilla scroll-reveal behaviour.
 * Returns a ref you can attach to any element to scope the observer.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(dep?: unknown) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current ?? document;
    if (typeof IntersectionObserver === "undefined") {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) =>
        el.classList.add("is-inview")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) =>
      observer.observe(el)
    );

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);

  return ref;
}
