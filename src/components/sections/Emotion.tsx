"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const MOODS = [
  { src: "skyline", line: "They won't remember your words." },
  { src: "corridor", line: "They'll remember your presence." },
  { src: "silhouette", line: "They'll remember ZENX." },
];

export default function Emotion() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray<HTMLElement>(".mood-stage");
      stages.forEach((stage) => {
        const img = stage.querySelector(".mood-img");
        const text = stage.querySelector(".mood-line");
        gsap.set(img, { clipPath: "circle(0% at 50% 50%)" });
        gsap.set(text, { opacity: 0, y: 14 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top 65%",
            end: "top 20%",
            scrub: true,
          },
        });
        tl.to(img, { clipPath: "circle(75% at 50% 50%)", ease: "none" }, 0)
          .to(text, { opacity: 1, y: 0, ease: "none" }, 0.15);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative w-full" style={{ background: "#050505" }}>
      {MOODS.map((m) => (
        <div key={m.src} className="mood-stage relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
          <div className="mood-img absolute inset-0" style={{ filter: "brightness(0.6)" }}>
            <Image src={`/img/mood-${m.src}.webp`} alt={m.src} fill className="object-cover" />
          </div>
          <p
            className="mood-line relative z-10 text-center px-8"
            style={{ fontSize: "clamp(24px, 3.4vw, 46px)", fontWeight: 200, maxWidth: "18ch" }}
          >
            {m.line}
          </p>
        </div>
      ))}
    </section>
  );
}
