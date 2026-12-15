"use client";

import { useState, useEffect } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import { SunIcon, MoonIcon, DownloadIcon } from "@/components/icons";

const NAV_LINKS = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Skills",     href: "#skills" },
  { label: "Contact",    href: "#contact" },
];

const SECTION_IDS = ["about", "experience", "projects", "skills", "education", "contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const { theme, toggle } = useTheme();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <nav
      style={{
        backgroundColor: solid ? "var(--nav-bg)" : "transparent",
        borderBottomColor: solid ? "var(--border)" : "transparent",
        backdropFilter: solid ? "blur(14px)" : "none",
        WebkitBackdropFilter: solid ? "blur(14px)" : "none",
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b transition-colors"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16">
          <a href="#hero" className="nav-link font-mono text-sm font-semibold tracking-wider">
            AK<span className="text-brand">.</span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.slice(1);
                return (
                  <li key={label}>
                    <a
                      href={href}
                      className={`nav-link font-mono text-[11px] tracking-[0.12em] uppercase ${activeSection === id ? "active" : ""}`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button onClick={toggle} aria-label="Toggle theme" className="nav-link p-1.5 rounded-md">
              {mounted && (theme === "dark" ? <SunIcon /> : <MoonIcon />)}
            </button>

            <a href={profile.resume} download className="btn btn-primary btn-sm">
              <DownloadIcon size={13} /> Resume
            </a>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggle} aria-label="Toggle theme" className="nav-link p-1.5">
              {mounted && (theme === "dark" ? <SunIcon /> : <MoonIcon />)}
            </button>
            <button
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="flex flex-col gap-[5px] p-2"
            >
              <span className="block w-5 h-px transition-all duration-200 origin-center"
                style={{ background: "var(--text-2)", transform: menuOpen ? "translateY(6px) rotate(45deg)" : "" }} />
              <span className="block w-5 h-px transition-all duration-200"
                style={{ background: "var(--text-2)", opacity: menuOpen ? 0 : 1 }} />
              <span className="block w-5 h-px transition-all duration-200 origin-center"
                style={{ background: "var(--text-2)", transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? "360px" : "0", backgroundColor: "var(--bg-alt)" }}
      >
        <ul className="max-w-5xl mx-auto px-6 py-5 flex flex-col gap-5">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="nav-link font-mono text-xs tracking-[0.12em] uppercase"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
              <DownloadIcon size={13} /> Download Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
