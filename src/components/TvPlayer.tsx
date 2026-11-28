"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import EpisodeRail from "./EpisodeRail";

interface TvPlayerProps {
  tmdbId: string;
  season: number;
  episode: number;
}

export default function TvPlayer({ tmdbId, season, episode }: TvPlayerProps) {
  const src = `https://vidly.pro/tv/${tmdbId}/${season}/${episode}`;
  const [railOpen, setRailOpen] = useState(false);
  const router = useRouter();

  const handleEpisodeSelect = useCallback(
    (s: number, e: number) => {
      router.push(`/tv/${tmdbId}/${s}/${e}`);
      setRailOpen(false);
    },
    [tmdbId, router]
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        display: "flex",
      }}
    >
      {/* Player */}
      <div style={{ flex: 1, position: "relative", minWidth: 0 }}>
        <iframe
          src={src}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            display: "block",
          }}
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="no-referrer-when-downgrade"
          title="TV Player"
        />

        {/* Episodes button — top-right corner, fades when not needed */}
        <button
          onClick={() => setRailOpen((v) => !v)}
          aria-label={railOpen ? "Close episode list" : "Open episode list"}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "rgba(10,10,10,0.75)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            color: "#e2e8f0",
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "13px",
            fontWeight: 500,
            padding: "8px 14px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            letterSpacing: "0.01em",
            zIndex: 10,
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(30,30,36,0.9)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(10,10,10,0.75)")
          }
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <rect x="1" y="2" width="12" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1" y="6.25" width="12" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="1" y="10.5" width="12" height="1.5" rx="0.75" fill="currentColor" />
          </svg>
          S{String(season).padStart(2, "0")} E{String(episode).padStart(2, "0")}
        </button>
      </div>

      {/* Episode rail */}
      <EpisodeRail
        tmdbId={tmdbId}
        currentSeason={season}
        currentEpisode={episode}
        open={railOpen}
        onSelect={handleEpisodeSelect}
        onClose={() => setRailOpen(false)}
      />
    </div>
  );
}
