"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useFrameSequence } from "@/lib/useFrameSequence";

gsap.registerPlugin(ScrollTrigger);

export default function Rotation() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const claimRef = useRef<HTMLHeadingElement>(null);
  const { ready, draw } = useFrameSequence("rotation");
  const frame = useRef({ p: 0 });

  useEffect(() => {
    if (!ready) return;
    draw(canvasRef.current, 0);

    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      }).to(frame.current, {
        p: 1,
        ease: "none",
        onUpdate: () => draw(canvasRef.current, frame.current.p),
      });

      const chars = claimRef.current?.querySelectorAll("span") ?? [];
      gsap.set(chars, { y: 20, opacity: 0 });
      gsap.to(chars, {
        y: 0,
        opacity: 1,
        stagger: 0.03,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 60%",
          end: "top 20%",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [ready, draw]);

  return (
    <section ref={root} className="relative h-[300vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 65% at 50% 50%, transparent 45%, rgba(5,5,5,0.92) 100%)",
          }}
        />
        <h2
          ref={claimRef}
          className="relative z-10 text-center px-6"
          style={{
            fontSize: "clamp(28px, 4.5vw, 64px)",
            fontWeight: 200,
            letterSpacing: "-0.01em",
            maxWidth: "16ch",
            margin: "0 auto",
          }}
        >
          {"Crafted Beyond Fragrance.".split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-[0.28em]">
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
