"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const INGREDIENTS = [
  { name: "bergamot", top: "14%", left: "12%", size: 150 },
  { name: "amber", top: "8%", left: "62%", size: 190 },
  { name: "oud", top: "58%", left: "6%", size: 170 },
  { name: "vanilla", top: "62%", left: "70%", size: 150 },
  { name: "sandalwood", top: "34%", left: "82%", size: 130 },
  { name: "leather", top: "40%", left: "40%", size: 140 },
];

export default function Ingredients() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".ingredient-item");
      items.forEach((el, i) => {
        gsap.set(el, {
          y: i % 2 === 0 ? -60 : 60,
          x: (i - items.length / 2) * 4,
          opacity: 0,
          scale: 0.85,
        });
        gsap.to(el, {
          y: 0,
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "top 20%",
            scrub: true,
          },
        });
        // slow ambient drift once settled
        gsap.to(el, {
          y: "+=10",
          duration: 3 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1,
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative min-h-[130vh] w-full flex items-center justify-center overflow-hidden"
      style={{ background: "var(--obsidian)" }}
    >
      <div data-reveal className="absolute top-[8vh] left-1/2 -translate-x-1/2 text-center z-20">
        <p className="kicker">Composition</p>
        <h2 style={{ fontSize: "clamp(30px, 4vw, 56px)", fontWeight: 200 }}>
          Six notes. One presence.
        </h2>
      </div>

      <div className="relative w-full max-w-5xl h-[70vh]">
        {INGREDIENTS.map((ing) => (
          <div
            key={ing.name}
            className="ingredient-item absolute img-blend"
            style={{ top: ing.top, left: ing.left, width: ing.size }}
          >
            <Image
              src={`/img/ingredient-${ing.name}.webp`}
              alt={ing.name}
              width={900}
              height={900}
              className="w-full h-auto"
            />
            <p
              className="text-center mt-3 uppercase"
              style={{ fontSize: 11, letterSpacing: "0.25em", textIndent: "0.25em", color: "var(--text-dim)" }}
            >
              {ing.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
