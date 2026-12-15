"use client";

import JungleScene from "@/components/JungleScene";

/**
 * SectionHeading — consistent heading block used across all sections.
 * `index` renders as a small numbered eyebrow, e.g. "02 — Where I've worked".
 */
export default function SectionHeading({ index, label, title, headingRef, animal, caption }) {
  return (
    <div ref={headingRef} className="reveal mb-12 flex items-end justify-between gap-6">
      <div>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase mb-3 flex items-center gap-2">
          {index && <span className="text-brand">{index}</span>}
          {index && <span className="inline-block w-6 h-px" style={{ background: "var(--brand-border)" }} />}
          <span style={{ color: "var(--text-3)" }}>{label}</span>
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--text-1)" }}>
          {title}
        </h2>
      </div>
      {animal && <JungleScene animal={animal} caption={caption} />}
    </div>
  );
}
