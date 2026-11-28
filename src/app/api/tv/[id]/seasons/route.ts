import { NextResponse } from "next/server";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_KEY = process.env.TMDB_API_KEY ?? "e82d9bc7d75fda06a3f4fecf141ddd59";

interface TmdbSeasonSummary {
  season_number: number;
  episode_count: number;
}

interface TmdbEpisode {
  episode_number: number;
  name: string;
  overview: string;
  still_path: string | null;
  runtime: number | null;
}

interface TmdbSeasonDetail {
  episodes: TmdbEpisode[];
}

async function tmdb(path: string, params: Record<string, string> = {}) {
  if (!TMDB_KEY) return null;
  const url = new URL(`${TMDB_BASE}${path}`);
  url.searchParams.set("api_key", TMDB_KEY);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }
  const res = await fetch(url.toString(), {
    next: { revalidate: 3600 }, // cache 1 hour
  });
  if (!res.ok) return null;
  return res.json();
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!TMDB_KEY) {
    // No TMDB key — return an empty structure so the rail still renders
    return NextResponse.json([], { status: 200 });
  }

  // Get show details to find which seasons exist
  const show = await tmdb(`/tv/${id}`);
  if (!show) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Filter out specials (season 0) and get real seasons
  const realSeasons: TmdbSeasonSummary[] = (show.seasons ?? []).filter(
    (s: TmdbSeasonSummary) => s.season_number > 0
  );

  // Fetch all season episode lists in parallel (cap at 10 seasons to stay fast)
  const seasonNumbers = realSeasons
    .map((s) => s.season_number)
    .slice(0, 10);

  const seasonDetails = await Promise.all(
    seasonNumbers.map((n) => tmdb(`/tv/${id}/season/${n}`))
  );

  const result = seasonDetails
    .map((detail: TmdbSeasonDetail | null, idx) => {
      if (!detail) return null;
      const seasonNum = seasonNumbers[idx];
      return {
        season: seasonNum,
        episodes: detail.episodes.map((ep: TmdbEpisode) => ({
          ep: ep.episode_number,
          name: ep.name ?? "",
          overview: ep.overview ?? "",
          still: ep.still_path ?? null,
          runtime: ep.runtime ?? null,
        })),
      };
    })
    .filter(Boolean);

  return NextResponse.json(result, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
