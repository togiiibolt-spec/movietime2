import { notFound } from "next/navigation";
import TvPlayer from "@/components/TvPlayer";

interface PageProps {
  params: Promise<{ id: string; season: string; episode: string }>;
}

export default async function TvEpisodePage({ params }: PageProps) {
  const { id, season, episode } = await params;

  if (!/^\d+$/.test(id) || !/^\d+$/.test(season) || !/^\d+$/.test(episode)) {
    notFound();
  }

  return (
    <TvPlayer
      tmdbId={id}
      season={parseInt(season, 10)}
      episode={parseInt(episode, 10)}
    />
  );
}

export function generateMetadata() {
  return { title: "Movie Time" };
}
