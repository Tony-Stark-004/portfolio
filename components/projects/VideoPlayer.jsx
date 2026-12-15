"use client";

import { useState } from "react";
import { PlayIcon } from "@/components/icons";

function getYouTubeId(url) {
  const match = url.match(/[?&]v=([^&]+)/) || url.match(/youtu\.be\/([^?]+)/);
  return match ? match[1] : null;
}

/**
 * Lightweight YouTube player: shows the thumbnail and only loads the
 * (heavy) YouTube iframe after the visitor clicks play.
 */
export default function VideoPlayer({ youtubeUrl, title = "Project demo", posterAspect = "16 / 9" }) {
  const [playing, setPlaying] = useState(false);
  if (!youtubeUrl) return null;
  const videoId = getYouTubeId(youtubeUrl);
  if (!videoId) return null;

  return (
    <div
      className="relative w-full rounded-xl overflow-hidden border"
      // posterAspect crops black borders baked into a video's thumbnail; the player itself is 16:9.
      style={{ aspectRatio: playing ? "16 / 9" : posterAspect, borderColor: "var(--border-2)", background: "#000" }}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 w-full h-full cursor-pointer"
          aria-label={`Play ${title}`}
        >
          {/* HD 16:9 thumbnail (no letterbox bars); falls back to the always-present 4:3 one. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
            onError={(e) => {
              const fallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
              if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
            }}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {/* Dim + bottom gradient so the button and label read on any thumbnail */}
          <span
            className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-70"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.05) 100%)" }}
            aria-hidden="true"
          />
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 rounded-full transition-transform duration-200 group-hover:scale-110"
            style={{ background: "var(--brand)", color: "var(--brand-ink)", boxShadow: "0 10px 30px -10px rgba(0,0,0,0.6)" }}
          >
            <PlayIcon />
          </span>
          <span className="absolute left-5 bottom-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-white">
            <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#ef4444" }} />
            Watch demo
          </span>
        </button>
      )}
    </div>
  );
}
