"use client";

import { useEffect, useRef } from "react";

/** Attaches data-reveal to every matching child and toggles .in via IO. */
export function useReveal<T extends HTMLElement>(selector = "[data-reveal]") {
  const root = useRef<T | null>(null);

  useEffect(() => {
    const scope = root.current;
    if (!scope) return;
    const els = Array.from(scope.querySelectorAll<HTMLElement>(selector));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.18 }
    );
    els.forEach((el) => io.observe(el));

    // fallback for instant jumps / throttled tabs
    const revealNow = () => {
      els.forEach((el) => {
        if (el.classList.contains("in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
          el.classList.add("in");
        }
      });
    };
    window.addEventListener("scroll", revealNow, { passive: true });
    revealNow();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", revealNow);
    };
  }, [selector]);

  return root;
}
