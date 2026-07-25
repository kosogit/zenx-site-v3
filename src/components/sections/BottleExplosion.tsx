"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const PARTICLE_COUNT = 60;

export default function BottleExplosion() {
  const root = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLHeadingElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const shatterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const particles = gsap.utils.toArray<HTMLElement>(".burst-particle");
      const logoChars = logoRef.current?.querySelectorAll("span") ?? [];

      gsap.set(logoChars, { opacity: 0, y: 20, scale: 0.7 });
      gsap.set(bottleRef.current, { opacity: 1, scale: 1 });
      gsap.set(shatterRef.current, { opacity: 0, scale: 0.92 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      // freeze on the intact bottle, then crossfade into the shattered still
      // right as the particle burst fires
      tl.to(bottleRef.current, { scale: 1.05, duration: 0.15 })
        .to(bottleRef.current, { opacity: 0, scale: 0.9, duration: 0.15 }, "+=0.05")
        .to(shatterRef.current, { opacity: 1, scale: 1.06, duration: 0.3, ease: "power2.out" }, "<")
        .to(
          particles,
          {
            opacity: 1,
            x: (i) => Math.cos((i / PARTICLE_COUNT) * Math.PI * 2) * gsap.utils.random(120, 340),
            y: (i) => Math.sin((i / PARTICLE_COUNT) * Math.PI * 2) * gsap.utils.random(80, 240),
            duration: 0.4,
            ease: "power2.out",
            stagger: 0.003,
          },
          "<"
        )
        .to(shatterRef.current, { opacity: 0, scale: 1.14, duration: 0.4, ease: "power1.in" }, "+=0.05")
        .to(
          particles,
          {
            x: 0,
            y: 0,
            opacity: 0.15,
            duration: 0.35,
            ease: "power2.inOut",
            stagger: 0.002,
          },
          "<"
        )
        .to(
          logoChars,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: "back.out(1.6)",
            stagger: 0.04,
          },
          "<+0.1"
        );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative h-[240vh] w-full"
      style={{ background: "radial-gradient(ellipse at 50% 50%, #0d0d0f, #050505 75%)" }}
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div ref={particlesRef} className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
            <span
              key={i}
              className="burst-particle absolute rounded-full"
              style={{
                width: i % 3 === 0 ? 5 : 2,
                height: i % 3 === 0 ? 5 : 2,
                background: i % 3 === 0 ? "var(--gold-bright)" : "var(--gold)",
                opacity: 0,
              }}
            />
          ))}
        </div>

        {/* intact bottle — freezes, then fades out right as the burst fires */}
        <div ref={bottleRef} className="absolute z-0 pointer-events-none" style={{ width: 220 }}>
          <Image
            src="/img/explosion-intact.webp"
            alt="ZENX, intact"
            width={647}
            height={461}
            className="w-full h-auto"
          />
        </div>

        {/* shattered still — crossfades in on top of the intact bottle at the burst moment,
            then fully clears before the wordmark forms */}
        <div ref={shatterRef} className="absolute z-0 pointer-events-none" style={{ width: 340 }}>
          <Image
            src="/img/explosion.webp"
            alt="ZENX, shattered"
            width={2426}
            height={1728}
            className="w-full h-auto"
          />
        </div>

        <h2
          ref={logoRef}
          className="relative z-20 uppercase"
          style={{ fontSize: "clamp(48px, 9vw, 140px)", fontWeight: 200, letterSpacing: "0.04em" }}
        >
          {"ZENX".split("").map((ch, i) => (
            <span key={i} className="inline-block" style={{ color: "var(--gold-bright)" }}>
              {ch}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
