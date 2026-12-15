"use client";

import { useState } from "react";
import { GitHubIcon } from "@/components/icons";

const ChevronIcon = ({ open }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function ReposList({ repos }) {
  // Long repo lists start collapsed so the card stays scannable.
  const [open, setOpen] = useState(repos.length <= 2);

  return (
    <div className="mt-6">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="nav-link flex items-center gap-2 w-full text-left"
      >
        <GitHubIcon size={13} />
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase flex-1">
          {repos.length} {repos.length === 1 ? "Repository" : "Repositories"}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div className="grid sm:grid-cols-2 gap-2 mt-3">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-2.5 px-3 py-2.5 min-w-0 overflow-hidden"
              style={{ background: "var(--bg)", borderRadius: 10 }}
            >
              <span className="text-sm mt-0.5 shrink-0" aria-hidden="true">{repo.icon}</span>
              <div className="min-w-0 overflow-hidden">
                <p className="font-mono text-[12px] truncate" style={{ color: "var(--text-2)" }}>{repo.name}</p>
                <p className="text-[11px] mt-0.5" style={{ color: "var(--text-3)" }}>{repo.desc}</p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
