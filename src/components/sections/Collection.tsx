"use client";

import Image from "next/image";
import { useReveal } from "@/lib/useReveal";

const VARIANTS = [
  { key: "noir", name: "ZENX Noir", note: "Black smoke, gold particles" },
  { key: "aura", name: "ZENX Aura", note: "Soft white mist, glass reflections" },
  { key: "midnight", name: "ZENX Midnight", note: "Blue-black lighting, floating stars" },
];

export default function Collection() {
  const root = useReveal<HTMLElement>();

  return (
    <section ref={root} className="section-pad" style={{ background: "var(--bg)" }}>
      <div data-reveal className="text-center mb-16">
        <p className="kicker">The Collection</p>
        <h2 style={{ fontSize: "clamp(30px, 4vw, 56px)", fontWeight: 200 }}>Three identities.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {VARIANTS.map((v) => (
          <div
            key={v.key}
            data-reveal
            className="group relative overflow-hidden rounded-sm"
            style={{ border: "1px solid rgba(244,241,234,0.08)" }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={`/img/collection-${v.key}.webp`}
                alt={v.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 transition-opacity duration-500 opacity-60 group-hover:opacity-30"
                style={{ background: "linear-gradient(to top, #050505, transparent 60%)" }}
              />
            </div>
            <div className="p-6 text-center">
              <p style={{ fontSize: 16, letterSpacing: "0.08em", color: "var(--text)" }}>{v.name}</p>
              <p style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 6 }}>{v.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
