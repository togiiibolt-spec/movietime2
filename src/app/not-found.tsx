export default function NotFound() {
  return (
    <main
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        flexDirection: "column",
        gap: "8px",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <span style={{ fontSize: "14px", color: "#6b7280" }}>
        No movie or series at this ID.
      </span>
      <span style={{ fontSize: "12px", color: "#374151" }}>
        Check the TMDB ID and try again.
      </span>
    </main>
  );
}
