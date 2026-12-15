"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { MailIcon, CheckIcon } from "@/components/icons";

/**
 * `mailto:` silently does nothing when the visitor has no desktop mail app
 * configured (very common with webmail users). So the click always copies the
 * address first and shows feedback, then still lets `mailto:` try to open a
 * mail client for people who have one.
 */
export default function EmailButton({ label = "Email me", className = "btn btn-ghost" }) {
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the mailto: navigation below still runs.
    }
  };

  return (
    <a href={`mailto:${profile.email}`} onClick={onClick} className={className} aria-live="polite">
      {copied ? <CheckIcon /> : <MailIcon />}
      {copied ? "Email copied" : label}
    </a>
  );
}

export function gmailComposeUrl() {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
}
