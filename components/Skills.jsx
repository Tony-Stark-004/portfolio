"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { skillGroups, coreSkills } from "@/data/skills";
import SectionHeading from "@/components/SectionHeading";

function SkillGroup({ group, index }) {
  const ref = useScrollReveal({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`reveal card p-5 ${group.wide ? "sm:col-span-2 lg:col-span-3" : ""}`}
      style={{ transitionDelay: `${index * 0.05}s` }}
    >
      <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase mb-3" style={{ color: "var(--text-3)" }}>
        {group.label}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <span key={skill} className={`chip ${coreSkills.has(skill) ? "chip-brand" : ""}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headingRef = useScrollReveal();
  return (
    <section id="skills" className="py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <SectionHeading index="04" label="What I work with" title="Skills" headingRef={headingRef}
          animal="monkey" caption="The monkey leapt from branch to branch, tool to tool." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.label} group={group} index={i} />
          ))}
        </div>
        <p className="font-mono text-[11px] mt-5 flex items-center gap-2" style={{ color: "var(--text-3)" }}>
          <span className="chip chip-brand" style={{ padding: "3px 8px" }}>core</span>
          daily-driver stack
        </p>
      </div>
    </section>
  );
}
