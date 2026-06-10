"use client";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #262626", background: "#0A0A0A", marginTop: "auto" }}>
      <div
        className="container-main"
        style={{
          padding: "1.5rem",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", fontWeight: 700, color: "#4EDEA3" }}>
          ROOT@PORTFOLIO:~#
        </span>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#A3A3A3" }}>
          <span><span style={{ color: "#4EDEA3" }}>●</span> Uptime: 99.99%</span>
          <span>Latency: 24ms</span>
          <span style={{ color: "#4EDEA3", fontWeight: 700 }}>System Status: OPERATIONAL</span>
        </div>

        <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#525252" }}>
          © {new Date().getFullYear()} Hassan Raza. DEPLOY_READY.
        </span>
      </div>
    </footer>
  );
}
