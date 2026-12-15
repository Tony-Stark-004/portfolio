"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/SectionHeading";
import { ArrowUpRight } from "@/components/icons";

function BulletTitle({ bullet }) {
  if (!bullet.href) {
    return <span style={{ color: "var(--text-1)" }}>{bullet.title}</span>;
  }
  return (
    <a href={bullet.href} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1">
      {bullet.title}
      <ArrowUpRight size={11} />
    </a>
  );
}

function TimelineItem({ job, index }) {
  const ref = useScrollReveal({ threshold: 0.08 });
  return (
    <article ref={ref} className="reveal relative pl-8" style={{ transitionDelay: `${index * 0.1}s` }}>
      {/* Timeline dot */}
      <span
        className="absolute left-0 top-[9px] w-[9px] h-[9px] rounded-full"
        style={{
          background: index === 0 ? "var(--brand)" : "var(--border-h)",
          boxShadow: index === 0 ? "0 0 0 4px var(--brand-soft)" : "none",
        }}
        aria-hidden="true"
      />

      <div className="card p-6 md:p-7">
        <header className="flex flex-wrap justify-between gap-3 mb-6">
          <div>
            <h3 className="font-semibold text-lg tracking-tight" style={{ color: "var(--text-1)" }}>
              {job.company}
            </h3>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-2)" }}>{job.role}</p>
          </div>
          <div className="text-right">
            <p className="font-mono text-xs" style={{ color: "var(--text-2)" }}>{job.period}</p>
            <p className="font-mono text-xs mt-0.5" style={{ color: "var(--text-3)" }}>{job.location}</p>
          </div>
        </header>

        <ul className="space-y-5">
          {job.bullets.map((bullet) => (
            <li key={bullet.title} className="grid gap-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <h4 className="font-semibold text-[14px] tracking-tight">
                  <BulletTitle bullet={bullet} />
                </h4>
                {bullet.metric && <span className="chip chip-brand">{bullet.metric}</span>}
              </div>
              <p className="text-[14px] leading-relaxed" style={{ color: "var(--text-2)" }}>{bullet.text}</p>
            </li>
          ))}
        </ul>

        {job.tags && (
          <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t" style={{ borderColor: "var(--border)" }}>
            {job.tags.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Experience() {
  const headingRef = useScrollReveal();
  return (
    <section id="experience" className="py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <SectionHeading index="02" label="Where I've worked" title="Experience" headingRef={headingRef}
          animal="elephant" caption="The elephant carried heavy loads and never forgot a lesson." />
        <div className="relative timeline-track space-y-6">
          {experience.map((job, i) => (
            <TimelineItem key={job.id} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
