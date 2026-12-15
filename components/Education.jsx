"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { education } from "@/data/education";
import SectionHeading from "@/components/SectionHeading";

function EduCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });
  return (
    <article
      ref={ref}
      className="reveal card p-6 md:p-7 flex flex-wrap items-center justify-between gap-4"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div>
        <h3 className="font-semibold text-base md:text-lg tracking-tight" style={{ color: "var(--text-1)" }}>
          {item.institution}
        </h3>
        <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>
          {item.degree} · {item.field}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <span className="chip chip-brand">{item.grade}</span>
        <span className="font-mono text-xs" style={{ color: "var(--text-3)" }}>{item.period}</span>
      </div>
    </article>
  );
}

export default function Education() {
  const headingRef = useScrollReveal();
  return (
    <section id="education" className="py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <SectionHeading index="05" label="Academic background" title="Education" headingRef={headingRef}
          animal="deer" caption="The deer stayed alert, and kept on learning." />
        <div className="grid gap-4">
          {education.map((item, i) => (
            <EduCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
