import { notFound } from "next/navigation";
import MoviePlayer from "@/components/MoviePlayer";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MoviePage({ params }: PageProps) {
  const { id } = await params;

  // Validate: must be a numeric TMDB ID
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  return <MoviePlayer tmdbId={id} />;
}

export function generateMetadata() {
  return { title: "Movie Time" };
}
