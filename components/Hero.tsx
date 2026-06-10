"use client";

const CODE_SNIPPET = `<span style="color:#6b7280">// Aggregation pipeline - booking metrics</span>
<span style="color:#4EDEA3">async</span> <span style="color:#a3defe">getBookingMetrics</span>(eventId: <span style="color:#fca5a5">string</span>) {
  <span style="color:#4EDEA3">const</span> pipeline = [
    { <span style="color:#a3defe">$match</span>: { eventId, status: <span style="color:#fca5a5">'confirmed'</span> } },
    { <span style="color:#a3defe">$group</span>: {
        _id: <span style="color:#fca5a5">'$userId'</span>,
        totalSpent: { <span style="color:#a3defe">$sum</span>: <span style="color:#fca5a5">'$amount'</span> },
        lastBooking: { <span style="color:#a3defe">$max</span>: <span style="color:#fca5a5">'$createdAt'</span> }
    }},
    { <span style="color:#a3defe">$sort</span>: { totalSpent: <span style="color:#fca5a5">-1</span> } },
    { <span style="color:#a3defe">$limit</span>: <span style="color:#fca5a5">500</span> }
  ];
  <span style="color:#4EDEA3">return</span> <span style="color:#4EDEA3">await</span> <span style="color:#fca5a5">this</span>.db.<span style="color:#a3defe">aggregate</span>(pipeline);
}`;

export default function Hero() {
  return (
    <section
      id="hero"
      className="section"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "6rem" }}
    >
      <div className="container-main">
        <div className="grid-2">
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4EDEA3", letterSpacing: "0.05em" }}>
              &gt; whoami
            </span>

            <div>
              <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontWeight: 700, color: "white", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                Hassan{" "}
                <span style={{ background: "linear-gradient(135deg, #4EDEA3, #a3defe)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Raza
                </span>
                .
              </h1>
            </div>

            <h2 style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)", fontWeight: 500, color: "#c4c7c8", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
              Senior Node.js Developer &amp; Software Architect
            </h2>

            <p style={{ color: "#737373", lineHeight: 1.75, maxWidth: "34rem", fontSize: "15px" }}>
              I build scalable backend architectures, optimize high-traffic databases, and integrate AI workflows for enterprise applications. Currently leading backend development at{" "}
              <span style={{ color: "#e5e2e1" }}>TapTap Technologies</span>.
            </p>

            {/* Status */}
            <div
              className="bento-card"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 1rem", width: "fit-content" }}
            >
              <div
                className="pulse-glow"
                style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4EDEA3", flexShrink: 0 }}
              />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#a3a3a3" }}>
                Available for new projects
              </span>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
              <a
                href="#contact"
                id="hero-cta-primary"
                style={{
                  padding: "0.75rem 1.5rem",
                  background: "#4EDEA3",
                  color: "#0A0A0A",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "14px",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              >
                Discuss Your Project
              </a>
              <a
                href="#work"
                id="hero-cta-secondary"
                style={{
                  padding: "0.75rem 1.5rem",
                  border: "1px solid #262626",
                  color: "#a3a3a3",
                  borderRadius: "6px",
                  fontWeight: 500,
                  fontSize: "14px",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#3a3a3a";
                  (e.currentTarget as HTMLElement).style.color = "#e5e2e1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "#262626";
                  (e.currentTarget as HTMLElement).style.color = "#a3a3a3";
                }}
              >
                View Projects
              </a>
            </div>
          </div>

          {/* Right — Code Window */}
          <div className="code-window" style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
            <div className="code-titlebar">
              <div className="dot-red" />
              <div className="dot-yellow" />
              <div className="dot-green" />
              <span style={{ marginLeft: "0.5rem", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#525252" }}>
                metrics.service.ts
              </span>
            </div>
            <div style={{ padding: "1.5rem", overflowX: "auto" }}>
              <pre
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#c4c7c8", lineHeight: 1.75 }}
                dangerouslySetInnerHTML={{ __html: CODE_SNIPPET }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
