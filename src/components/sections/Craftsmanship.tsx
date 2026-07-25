"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const CALLOUTS = [
  { crop: "cap", label: "Cap", note: "Hand-turned brass, brushed matte", top: "18%", left: "50%" },
  { crop: "nozzle", label: "Nozzle", note: "0.1mm calibrated mist", top: "42%", left: "50%" },
  { crop: "engraving", label: "Engraving", note: "Etched by hand, one at a time", top: "58%", left: "50%" },
  { crop: "glass", label: "Glass", note: "Optical-grade, hand-blown", top: "76%", left: "50%" },
];

export default function Craftsmanship() {
  const root = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(spotRef.current, {
        y: "60vh",
        duration: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".callout").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, filter: "blur(6px)", x: -12 },
          {
            opacity: 1,
            filter: "blur(0px)",
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 75%", end: "top 55%", scrub: true },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[260vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0" style={{ filter: "brightness(0.5)" }}>
          <Image
            src="/img/macro-glass.webp"
            alt="ZENX craftsmanship detail"
            fill
            className="object-cover"
          />
        </div>
        <div
          ref={spotRef}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 520,
            height: 520,
            left: "50%",
            top: "-10vh",
            transform: "translateX(-50%)",
            background: "radial-gradient(circle, rgba(232,200,136,0.35), transparent 70%)",
            mixBlendMode: "screen",
          }}
        />
        <div className="relative z-10 text-center mb-[38vh]">
          <p className="kicker">Craft</p>
          <h2 style={{ fontSize: "clamp(30px, 4vw, 56px)", fontWeight: 200 }}>
            Precision in Every Detail.
          </h2>
        </div>

        <div className="absolute right-[8vw] top-1/2 -translate-y-1/2 z-10 flex flex-col gap-9 text-right">
          {CALLOUTS.map((c) => (
            <div key={c.crop} className="callout">
              <p
                style={{
                  fontSize: "clamp(20px, 2.2vw, 30px)",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  color: "var(--gold-bright)",
                  textShadow: "0 2px 18px rgba(0,0,0,0.85), 0 1px 3px rgba(0,0,0,0.9)",
                }}
              >
                {c.label}
              </p>
              <p
                style={{
                  fontSize: 13,
                  color: "var(--text)",
                  maxWidth: "24ch",
                  textShadow: "0 1px 8px rgba(0,0,0,0.85)",
                }}
              >
                {c.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
