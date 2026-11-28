export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        flexDirection: "column",
        gap: "12px",
        color: "#6b7280",
        fontFamily: "var(--font)",
        fontSize: "14px",
      }}
    >
      <span style={{ fontSize: "32px", letterSpacing: "-1px", color: "#e2e8f0", fontWeight: 600 }}>
        Movie Time
      </span>
      <span>
        Go to <code style={{ color: "#e2e8f0" }}>/movie/[tmdb_id]</code> or{" "}
        <code style={{ color: "#e2e8f0" }}>/tv/[tmdb_id]</code>
      </span>
    </main>
  );
}
