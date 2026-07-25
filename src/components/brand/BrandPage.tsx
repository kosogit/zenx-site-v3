"use client";

import Image from "next/image";
import { useReveal } from "@/lib/useReveal";

function CraftSplit({
  flip,
  eyebrow,
  title,
  body,
  img,
}: {
  flip?: boolean;
  eyebrow: string;
  title: string;
  body: string;
  img: string;
}) {
  return (
    <section className="section-pad">
      <div className={`grid md:grid-cols-2 gap-[6vw] items-center ${flip ? "" : ""}`}>
        <div data-reveal className={flip ? "md:order-2" : ""}>
          <p className="kicker">{eyebrow}</p>
          <h2 style={{ fontSize: "clamp(30px, 3.4vw, 52px)", fontWeight: 200, lineHeight: 1.05 }}>{title}</h2>
          <p className="mt-5" style={{ color: "var(--text-dim)", fontSize: 16, lineHeight: 1.7, maxWidth: "42ch" }}>
            {body}
          </p>
        </div>
        <div data-reveal className={`img-blend ${flip ? "md:order-1" : ""}`}>
          <Image src={img} alt={title} width={900} height={900} className="w-full h-auto rounded-sm" />
        </div>
      </div>
    </section>
  );
}

export default function BrandPage() {
  const root = useReveal<HTMLDivElement>();

  return (
    <div ref={root}>
      {/* ── manifesto ── */}
      <section className="section-pad text-center" style={{ padding: "22vh 7vw" }} id="story">
        <div data-reveal>
          <p className="kicker">ZENX</p>
          <h2 style={{ fontSize: "clamp(40px, 7vw, 100px)", fontWeight: 200, maxWidth: "16ch", margin: "0 auto", lineHeight: 1.05 }}>
            Luxury isn&rsquo;t worn. It&rsquo;s remembered.
          </h2>
        </div>
      </section>

      {/* ── origin ── */}
      <section className="section-pad">
        <div className="grid md:grid-cols-2 gap-[6vw] items-center">
          <div data-reveal>
            <p className="kicker">Origin</p>
            <h2 style={{ fontSize: "clamp(30px, 3.4vw, 52px)", fontWeight: 200, lineHeight: 1.05 }}>
              A scent should be a room, not a note.
            </h2>
            <p className="mt-5" style={{ color: "var(--text-dim)", fontSize: 16, lineHeight: 1.7, maxWidth: "42ch" }}>
              ZENX began with a refusal: fragrance that announces itself too loudly, too fast.
              We spent three years on restraint instead — a scent that arrives after you do.
            </p>
          </div>
          <div data-reveal className="img-blend">
            <Image src="/img/macro-glass.webp" alt="ZENX glass detail" width={900} height={900} className="w-full h-auto rounded-sm" />
          </div>
        </div>
      </section>

      {/* ── craft splits ── */}
      <div id="craft">
        <CraftSplit
          eyebrow="Craft — 01"
          title="Hand-blown, every time."
          body="No two bottles catch the light the same way. Each is blown by one glassmaker, in one sitting, from optical-grade crystal."
          img="/img/macro-cap.webp"
        />
        <CraftSplit
          flip
          eyebrow="Craft — 02"
          title="A mist, calibrated."
          body="The nozzle is machined to a tenth of a millimetre — the difference between a spray and a presence."
          img="/img/macro-nozzle.webp"
        />
      </div>

      {/* ── stats ── */}
      <section className="section-pad">
        <div className="flex flex-wrap justify-center gap-[8vw] text-center">
          {[
            { n: "100%", l: "Natural oils" },
            { n: "72 Hr", l: "Longevity" },
            { n: "1", l: "Glassmaker, by hand" },
          ].map((s) => (
            <div key={s.l} data-reveal>
              <div style={{ fontSize: "clamp(38px, 5vw, 72px)", fontWeight: 300, letterSpacing: "-0.02em", color: "var(--gold)" }}>
                {s.n}
              </div>
              <div className="mt-2 uppercase" style={{ fontSize: 11, letterSpacing: "0.25em", color: "var(--text-dim)" }}>
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── specs ── */}
      <section className="section-pad" id="specs">
        <div data-reveal>
          <p className="kicker text-center">Specifications</p>
          <table className="w-full max-w-[760px] mx-auto" style={{ borderCollapse: "collapse" }}>
            <tbody>
              {[
                ["Volume", "75 ml"],
                ["Concentration", "Extrait de Parfum"],
                ["Glass", "Hand-blown optical crystal"],
                ["Cap", "Brushed matte brass"],
                ["Origin", "Grasse, France"],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderBottom: "1px solid rgba(244,241,234,0.1)" }}>
                  <td className="py-4 uppercase" style={{ fontSize: 12, letterSpacing: "0.12em", color: "var(--text-dim)" }}>
                    {k}
                  </td>
                  <td className="py-4 text-right" style={{ fontSize: 15 }}>
                    {v}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── quote ── */}
      <section className="section-pad text-center">
        <div data-reveal style={{ maxWidth: "34ch", margin: "0 auto" }}>
          <blockquote style={{ fontSize: "clamp(22px, 2.6vw, 38px)", fontWeight: 300, lineHeight: 1.3 }}>
            &ldquo;It doesn&rsquo;t arrive. It was already there.&rdquo;
          </blockquote>
          <cite
            className="block mt-6 not-italic uppercase"
            style={{ fontSize: 12, letterSpacing: "0.25em", color: "var(--text-dim)" }}
          >
            Early owner, Lisbon
          </cite>
        </div>
      </section>

      {/* ── gallery ── */}
      <section className="section-pad" id="gallery">
        <div className="grid grid-cols-12 gap-[18px]">
          <div data-reveal className="col-span-12 md:col-span-7 aspect-[4/3] relative rounded-sm overflow-hidden">
            <Image src="/img/mood-skyline.webp" alt="" fill className="object-cover" />
          </div>
          <div data-reveal className="col-span-12 md:col-span-5 aspect-[4/5] relative rounded-sm overflow-hidden">
            <Image src="/img/collection-midnight.webp" alt="" fill className="object-cover" />
          </div>
          <div data-reveal className="col-span-12 md:col-span-5 aspect-square relative rounded-sm overflow-hidden">
            <Image src="/img/macro-engraving.webp" alt="" fill className="object-cover" />
          </div>
          <div data-reveal className="col-span-12 md:col-span-7 aspect-[16/10] relative rounded-sm overflow-hidden">
            <Image src="/img/mood-corridor.webp" alt="" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* ── closing cta ── */}
      <section className="section-pad text-center" style={{ padding: "20vh 7vw" }} id="reserve">
        <div data-reveal>
          <h2 style={{ fontSize: "clamp(34px, 5vw, 68px)", fontWeight: 200, lineHeight: 1.1 }}>
            Discover ZENX.
          </h2>
          <br />
          <a className="cta-btn" href="#">
            Reserve Yours
          </a>
        </div>
      </section>

      {/* ── footer ── */}
      <footer style={{ borderTop: "1px solid rgba(244,241,234,0.08)", padding: "9vh 7vw 6vh" }}>
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-[5vw] max-w-[1500px] mx-auto">
          <div>
            <span
              className="uppercase"
              style={{ letterSpacing: "0.4em", textIndent: "0.4em", color: "var(--gold)", fontSize: 13 }}
            >
              ZENX
            </span>
            <p className="mt-3" style={{ fontSize: 13, color: "var(--text-dim)", maxWidth: "32ch" }}>
              The art of presence. A concept fragrance house.
            </p>
          </div>
          <div>
            <h4 className="uppercase mb-4" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--text-dim)" }}>
              Product
            </h4>
            {["Story", "Craft", "Specs"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block mb-2.5" style={{ fontSize: 14, color: "var(--text-dim)" }}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h4 className="uppercase mb-4" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--text-dim)" }}>
              Company
            </h4>
            {["About", "Journal", "Stockists"].map((l) => (
              <a key={l} href="#" className="block mb-2.5" style={{ fontSize: 14, color: "var(--text-dim)" }}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <h4 className="uppercase mb-4" style={{ fontSize: 11, letterSpacing: "0.3em", color: "var(--text-dim)" }}>
              Support
            </h4>
            {["Care", "Warranty", "Contact"].map((l) => (
              <a key={l} href="#" className="block mb-2.5" style={{ fontSize: 14, color: "var(--text-dim)" }}>
                {l}
              </a>
            ))}
          </div>
        </div>
        <p
          className="mt-16 text-center uppercase"
          style={{ fontSize: 11, letterSpacing: "0.2em", color: "var(--text-faint)" }}
        >
          © 2026 ZENX. A concept built with AI. All imagery generated.
        </p>
      </footer>
    </div>
  );
}
