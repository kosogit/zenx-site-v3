"use client";

import { useEffect, useState } from "react";

export default function BrandNav() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const handler = () => {
      // film + GSAP sections run roughly 900vh before the brand page starts —
      // nav appears once we're into normal scrolling content
      setOn(window.scrollY > window.innerHeight * 7.5);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[80] flex items-center justify-between px-[4vw] py-[18px] transition-all duration-500"
      style={{
        background: "color-mix(in srgb, var(--bg) 82%, transparent)",
        backdropFilter: "blur(14px)",
        opacity: on ? 1 : 0,
        pointerEvents: on ? "auto" : "none",
        transform: on ? "none" : "translateY(-8px)",
      }}
    >
      <span
        style={{
          letterSpacing: "0.4em",
          textIndent: "0.4em",
          fontSize: 13,
          color: "var(--gold)",
          textTransform: "uppercase",
        }}
      >
        ZENX
      </span>
      <div className="hidden md:flex gap-[2.4vw]">
        {["Story", "Craft", "Specs", "Gallery"].map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="text-xs uppercase"
            style={{ letterSpacing: "0.18em", color: "var(--text-dim)" }}
          >
            {l}
          </a>
        ))}
      </div>
      <a href="#reserve" className="cta-btn" style={{ padding: "8px 22px" }}>
        Discover
      </a>
    </nav>
  );
}
