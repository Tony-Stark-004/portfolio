"use client";

import { profile } from "@/data/profile";

const LINKS = [
  { label: "GitHub",   href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "LeetCode", href: profile.links.leetcode },
  { label: "Email",    href: `mailto:${profile.email}` },
];

export default function Footer() {
  return (
    <footer className="border-t py-10" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-5xl mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[12px]" style={{ color: "var(--text-3)" }}>
          © {new Date().getFullYear()} <span style={{ color: "var(--text-2)" }}>{profile.name}</span>
          {" · "}{profile.role} · {profile.location}
        </p>

        <div className="flex gap-6">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="nav-link font-mono text-[12px]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
