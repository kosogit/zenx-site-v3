"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

function splitChars(text: string) {
  return text.split("").map((ch, i) => (
    <span key={i} className="inline-block" style={{ opacity: 0 }}>
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = titleRef.current?.querySelectorAll("span") ?? [];
      gsap.set(chars, { y: 24 });

      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(chars, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.045,
        ease: "power3.out",
      }).fromTo(
        ".hero-sub",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.5"
      );

      // idle floating bottle
      gsap.to(bottleRef.current, {
        y: -14,
        rotate: 1.2,
        duration: 4.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // scroll-out parallax
      gsap.to(root.current, {
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        opacity: 0.15,
        ease: "none",
      });
      gsap.to([bottleRef.current, titleRef.current, ".hero-sub"], {
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: -80,
        ease: "none",
      });

      // ambient particles drift
      const dots = particlesRef.current?.querySelectorAll(".dot") ?? [];
      dots.forEach((dot) => {
        gsap.to(dot, {
          y: `random(-40,40)`,
          x: `random(-30,30)`,
          opacity: `random(0.15,0.55)`,
          duration: `random(4,8)`,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      style={{ background: "radial-gradient(ellipse at 50% 40%, #0d0d0f 0%, #050505 70%)" }}
    >
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            className="dot absolute rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 2,
              height: 2,
              background: "var(--gold-bright)",
              opacity: 0.2,
            }}
          />
        ))}
      </div>

      <div
        ref={bottleRef}
        className="absolute img-blend"
        style={{ width: "26vw", minWidth: 220, maxWidth: 340, opacity: 0.9 }}
      >
        <Image
          src="/img/hero.webp"
          alt="ZENX bottle silhouette"
          width={1920}
          height={1080}
          priority
          className="w-full h-auto"
        />
      </div>

      <div className="relative z-10 text-center px-6">
        <h1
          ref={titleRef}
          className="uppercase"
          style={{
            fontSize: "clamp(56px, 11vw, 180px)",
            fontWeight: 200,
            letterSpacing: "0.02em",
            color: "var(--text)",
          }}
        >
          {splitChars("ZENX")}
        </h1>
        <p
          className="hero-sub mt-6"
          style={{
            fontSize: "clamp(13px, 1.4vw, 18px)",
            letterSpacing: "0.3em",
            textIndent: "0.3em",
            textTransform: "uppercase",
            color: "var(--text-dim)",
          }}
        >
          The Art of Presence
        </p>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[11px] uppercase"
        style={{ letterSpacing: "0.3em", textIndent: "0.3em", color: "var(--text-faint)" }}
      >
        Scroll
      </div>
    </section>
  );
}
