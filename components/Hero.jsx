"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { profile, heroStats, marqueeTech } from "@/data/profile";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, DownloadIcon, MailIcon } from "@/components/icons";
import EmailButton, { gmailComposeUrl } from "@/components/EmailButton";

const SOCIALS = [
  { label: "GitHub",   href: profile.links.github,   Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
  { label: "LeetCode", href: profile.links.leetcode, Icon: LeetCodeIcon },
];

export default function Hero() {
  const ref = useScrollReveal();
  const statsRef = useScrollReveal();

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pt-28 pb-10">
        <div ref={ref} className="reveal">
          {/* Availability badge */}
          <div
            className="inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 mb-8"
            style={{ borderColor: "var(--brand-border)", background: "var(--brand-soft)" }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-wide" style={{ color: "var(--text-1)" }}>
              {profile.availability}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-4">
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-5" style={{ color: "var(--text-1)" }}>
            {profile.role}
            <span className="font-normal" style={{ color: "var(--text-3)" }}> · Java · Spring Boot · Microservices</span>
          </h2>

          <p className="max-w-2xl leading-relaxed mb-9 text-[15px] md:text-base" style={{ color: "var(--text-2)" }}>
            {profile.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3">
            <a href={profile.resume} download className="btn btn-primary">
              <DownloadIcon /> Download Resume
            </a>
            <EmailButton />
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <MailIcon /> Gmail
            </a>
            <div className="flex items-center gap-1 ml-1">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="nav-link p-2.5 rounded-lg"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Impact stats */}
        <div ref={statsRef} className="reveal grid grid-cols-2 md:grid-cols-4 gap-3 mt-14" style={{ transitionDelay: "0.12s" }}>
          {heroStats.map(({ value, label }) => (
            <div key={label} className="card p-4 md:p-5">
              <p className="text-2xl md:text-[28px] font-bold tracking-tight text-brand leading-none mb-2">{value}</p>
              <p className="text-[12px] leading-snug" style={{ color: "var(--text-3)" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-10 pb-12">
        <div className="marquee" aria-label="Core technologies">
          <div className="marquee-track">
            {[...marqueeTech, ...marqueeTech].map((t, i) => (
              <span key={`${t}-${i}`} className="chip" aria-hidden={i >= marqueeTech.length}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
