"use client";

import { useState, useEffect, useRef } from "react";

interface Episode {
  ep: number;
  name: string;
  overview: string;
  still: string | null;
  runtime: number | null;
}

interface SeasonData {
  season: number;
  episodes: Episode[];
}

interface EpisodeRailProps {
  tmdbId: string;
  currentSeason: number;
  currentEpisode: number;
  open: boolean;
  onSelect: (season: number, episode: number) => void;
  onClose: () => void;
}

export default function EpisodeRail({
  tmdbId,
  currentSeason,
  currentEpisode,
  open,
  onSelect,
  onClose,
}: EpisodeRailProps) {
  const [seasons, setSeasons] = useState<SeasonData[]>([]);
  const [activeSeason, setActiveSeason] = useState(currentSeason);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeEpRef = useRef<HTMLButtonElement>(null);

  // Fetch season/episode data from our internal API
  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError(null);

    fetch(`/api/tv/${tmdbId}/seasons`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data: SeasonData[]) => {
        setSeasons(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load episode list.");
        setLoading(false);
      });
  }, [open, tmdbId]);

  // Scroll active episode into view when season data loads
  useEffect(() => {
    if (activeEpRef.current) {
      activeEpRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [seasons, activeSeason]);

  const currentSeasonData = seasons.find((s) => s.season === activeSeason);

  return (
    <>
      {/* Backdrop — only on mobile */}
      {open && (
        <div
          onClick={onClose}
          aria-hidden="true"
          style={{
            display: "none",
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            zIndex: 19,
          }}
          className="rail-backdrop"
        />
      )}

      <div
        role="dialog"
        aria-label="Episode list"
        aria-modal="false"
        style={{
          width: open ? "340px" : "0",
          minWidth: open ? "340px" : "0",
          overflow: "hidden",
          background: "#0e1015",
          borderLeft: open ? "1px solid #1f2328" : "none",
          display: "flex",
          flexDirection: "column",
          transition: "width 0.22s cubic-bezier(0.4,0,0.2,1), min-width 0.22s cubic-bezier(0.4,0,0.2,1)",
          zIndex: 20,
          height: "100%",
          flexShrink: 0,
        }}
      >
        {open && (
          <>
            {/* Rail header */}
            <div
              style={{
                padding: "16px 16px 12px",
                borderBottom: "1px solid #1f2328",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                  letterSpacing: "0.01em",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                Episodes
              </span>
              <button
                onClick={onClose}
                aria-label="Close episode list"
                style={{
                  background: "none",
                  border: "none",
                  color: "#6b7280",
                  cursor: "pointer",
                  padding: "4px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.1s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e2e8f0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Season tabs */}
            {seasons.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: "4px",
                  padding: "10px 12px",
                  overflowX: "auto",
                  flexShrink: 0,
                  borderBottom: "1px solid #1f2328",
                  scrollbarWidth: "none",
                }}
              >
                {seasons.map((s) => (
                  <button
                    key={s.season}
                    onClick={() => setActiveSeason(s.season)}
                    style={{
                      flexShrink: 0,
                      padding: "5px 11px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: activeSeason === s.season ? 600 : 400,
                      fontFamily: "Inter, system-ui, sans-serif",
                      border:
                        activeSeason === s.season
                          ? "1px solid #3b82f6"
                          : "1px solid #1f2328",
                      background:
                        activeSeason === s.season
                          ? "rgba(59,130,246,0.15)"
                          : "transparent",
                      color:
                        activeSeason === s.season ? "#93c5fd" : "#6b7280",
                      cursor: "pointer",
                      transition: "all 0.1s",
                      letterSpacing: "0.01em",
                    }}
                  >
                    S{String(s.season).padStart(2, "0")}
                  </button>
                ))}
              </div>
            )}

            {/* Episode list */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "8px 0",
              }}
            >
              {loading && (
                <div
                  style={{
                    padding: "32px 16px",
                    textAlign: "center",
                    color: "#6b7280",
                    fontSize: "13px",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Loading episodes…
                </div>
              )}

              {error && (
                <div
                  style={{
                    padding: "32px 16px",
                    textAlign: "center",
                    color: "#ef4444",
                    fontSize: "13px",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  {error}
                </div>
              )}

              {!loading &&
                !error &&
                currentSeasonData?.episodes.map((ep) => {
                  const isActive =
                    activeSeason === currentSeason && ep.ep === currentEpisode;
                  return (
                    <button
                      key={ep.ep}
                      ref={isActive ? activeEpRef : null}
                      onClick={() => onSelect(activeSeason, ep.ep)}
                      style={{
                        width: "100%",
                        display: "flex",
                        gap: "12px",
                        padding: "10px 16px",
                        background: isActive
                          ? "rgba(59,130,246,0.08)"
                          : "transparent",
                        border: "none",
                        borderLeft: isActive
                          ? "2px solid #3b82f6"
                          : "2px solid transparent",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "background 0.1s",
                        alignItems: "flex-start",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive)
                          e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive)
                          e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {/* Thumbnail */}
                      <div
                        style={{
                          width: "80px",
                          height: "46px",
                          flexShrink: 0,
                          borderRadius: "4px",
                          overflow: "hidden",
                          background: "#1a1d24",
                          position: "relative",
                        }}
                      >
                        {ep.still ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`https://image.tmdb.org/t/p/w185${ep.still}`}
                            alt=""
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              aria-hidden="true"
                            >
                              <circle
                                cx="10"
                                cy="10"
                                r="9"
                                stroke="#2d3139"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M8 7l5 3-5 3V7z"
                                fill="#4b5563"
                              />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Text */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            gap: "6px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 600,
                              color: isActive ? "#93c5fd" : "#6b7280",
                              fontFamily: "Inter, system-ui, sans-serif",
                              flexShrink: 0,
                              letterSpacing: "0.03em",
                            }}
                          >
                            E{String(ep.ep).padStart(2, "0")}
                          </span>
                          <span
                            style={{
                              fontSize: "13px",
                              fontWeight: isActive ? 600 : 400,
                              color: isActive ? "#e2e8f0" : "#cbd5e1",
                              fontFamily: "Inter, system-ui, sans-serif",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {ep.name || `Episode ${ep.ep}`}
                          </span>
                        </div>
                        {ep.runtime && (
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#4b5563",
                              fontFamily: "Inter, system-ui, sans-serif",
                              marginTop: "2px",
                            }}
                          >
                            {ep.runtime} min
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 600px) {
          .rail-backdrop { display: block !important; }
        }
      `}</style>
    </>
  );
}
