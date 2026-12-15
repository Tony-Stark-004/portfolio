"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import ReposList from "./ReposList";
import VideoPlayer from "./VideoPlayer";
import { GitHubIcon, YouTubeIcon } from "@/components/icons";

export default function ProjectCard({ project, index }) {
  const ref = useScrollReveal({ threshold: 0.05 });

  return (
    <article
      ref={ref}
      className="reveal card p-6 md:p-8"
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      {/* Header */}
      <header className="flex flex-wrap justify-between items-start gap-4 mb-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-brand">{project.number}</span>
          <h3 className="text-xl md:text-2xl font-semibold tracking-tight" style={{ color: "var(--text-1)" }}>
            {project.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              <GitHubIcon size={13} /> Code
            </a>
          )}
          {project.youtubeUrl && (
            <a href={project.youtubeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              <YouTubeIcon /> Demo
            </a>
          )}
        </div>
      </header>

      <p className="text-[15px] leading-relaxed mb-6 max-w-3xl" style={{ color: "var(--text-2)" }}>
        {project.description}
      </p>

      {/* Highlights */}
      <ul className="grid md:grid-cols-2 gap-3 mb-6">
        {project.highlights.map((h) => (
          <li
            key={h.text}
            className="flex gap-3 text-[13px] leading-relaxed rounded-lg p-3 border"
            style={{ background: "var(--bg)", borderColor: "var(--border)" }}
          >
            <span className="shrink-0" aria-hidden="true">{h.icon}</span>
            <span style={{ color: "var(--text-2)" }}>{h.text}</span>
          </li>
        ))}
      </ul>

      {/* Tech */}
      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="border-t my-6" style={{ borderColor: "var(--border)" }} />

      <VideoPlayer youtubeUrl={project.youtubeUrl} title={`${project.title} demo`} posterAspect={project.posterAspect} />
      {project.repos && <ReposList repos={project.repos} />}
    </article>
  );
}
