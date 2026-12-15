"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { profile } from "@/data/profile";
import { MailIcon, CopyIcon, CheckIcon, DownloadIcon, LinkedInIcon } from "@/components/icons";
import EmailButton, { gmailComposeUrl } from "@/components/EmailButton";
import JungleScene from "@/components/JungleScene";

export default function Contact() {
  const ref = useScrollReveal();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-24" style={{ background: "var(--bg-alt)" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div
          ref={ref}
          className="reveal card relative overflow-hidden p-8 md:p-12 text-center"
        >
          <div className="hero-glow" style={{ top: "-320px", right: "auto", left: "50%", transform: "translateX(-50%)" }} aria-hidden="true" />

          <div className="relative flex justify-center mb-2">
            <JungleScene animal="birds" align="center" caption="And the birds flew home with a message. Will you reply?" />
          </div>

          <p className="relative font-mono text-[11px] tracking-[0.16em] uppercase mb-4">
            <span className="text-brand">06</span>
            <span style={{ color: "var(--text-3)" }}> · Get in touch</span>
          </p>
          <h2 className="relative text-3xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: "var(--text-1)" }}>
            Hiring a Java backend engineer?
          </h2>
          <p className="relative max-w-xl mx-auto text-[15px] leading-relaxed mb-8" style={{ color: "var(--text-2)" }}>
            I&apos;m open to Java Backend / Software Engineer roles with a 15-day notice period.
            The fastest way to reach me is email.
          </p>

          <div className="relative flex flex-wrap justify-center gap-3">
            <EmailButton label={profile.email} className="btn btn-primary" />
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <MailIcon /> Open in Gmail
            </a>
            <button onClick={copyEmail} className="btn btn-ghost" aria-live="polite">
              {copied ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy email</>}
            </button>
            <a href={profile.resume} download className="btn btn-ghost">
              <DownloadIcon /> Resume
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <LinkedInIcon size={14} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
