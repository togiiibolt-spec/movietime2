"use client";

interface MoviePlayerProps {
  tmdbId: string;
}

export default function MoviePlayer({ tmdbId }: MoviePlayerProps) {
  const src = `https://vidly.pro/movie/${tmdbId}`;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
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
        title="Movie Player"
      />
    </div>
  );
}
