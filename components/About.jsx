"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { focusAreas } from "@/data/profile";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  const headingRef = useScrollReveal();
  const textRef    = useScrollReveal();
  const cardsRef   = useScrollReveal();

  const strong = { color: "var(--text-1)" };

  return (
    <section id="about" className="py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <SectionHeading index="01" label="Who I am" title="About" headingRef={headingRef}
          animal="peacock" caption="At dawn, the peacock danced, and the journey began." />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div ref={textRef} className="reveal space-y-4 text-[15px] leading-relaxed" style={{ color: "var(--text-2)" }}>
            <p>
              I&apos;m a <span className="font-medium" style={strong}>Backend Software Engineer</span> with{" "}
              <span className="font-medium" style={strong}>3.5 years</span> of experience shipping production
              SaaS with Java and Spring Boot.
            </p>
            <p>
              At <span className="font-medium" style={strong}>Wasserstoff</span>, I build bank, GST, and TDS
              reconciliation for a multi-tenant finance platform, and for LitLaw, Git-style legal document
              infrastructure and a real-time streaming legal AI assistant. Before that, I built compliance and KYC systems for enterprise
              clients at <span className="font-medium" style={strong}>Rooba Finance</span>.
            </p>
            <p>
              I care about the parts of backend work that don&apos;t show up in demos: fault tolerance, caching,
              rate limiting, and systems that keep behaving under load.
            </p>
            <p>
              <span className="text-brand font-medium">Currently open</span> to Java Backend / Software Engineer
              roles in Delhi NCR, Bangalore, Hyderabad, Pune, or remote.
            </p>
          </div>

          <div ref={cardsRef} className="reveal grid sm:grid-cols-2 gap-3" style={{ transitionDelay: "0.1s" }}>
            {focusAreas.map(({ glyph, title, text }) => (
              <div key={title} className="card card-lift p-5">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg font-mono text-sm mb-4 text-brand"
                  style={{ background: "var(--brand-soft)", border: "1px solid var(--brand-border)" }}
                  aria-hidden="true"
                >
                  {glyph}
                </span>
                <h3 className="font-semibold text-[15px] tracking-tight mb-1.5" style={{ color: "var(--text-1)" }}>
                  {title}
                </h3>
                <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-3)" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
