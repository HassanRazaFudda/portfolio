"use client";

const principles = [
  { icon: "🏗️", title: "Architecture First", description: "I design systems before I write code. Every service, every schema, every API contract is planned for the future state your product needs to reach." },
  { icon: "📈", title: "Business Logic Over Features", description: "I focus on delivering outcomes that accelerate your time-to-market. A well-designed backend that handles 50K users isn't a feature — it's a business asset." },
  { icon: "🤖", title: "AI as Infrastructure", description: "I treat AI models as infrastructure components, not magic boxes. That means fallback strategies, rate limiting, and prompt engineering that actually works in production." },
  { icon: "🔒", title: "Zero-Downtime Standards", description: "Whether migrating 22 database collections or deploying a new service, I plan for zero disruption. Your users shouldn't know a deployment happened." },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section">
      <div className="container-main">
        <div className="section-header">
          <span className="text-label" style={{ color: "#A3A3A3" }}>// the README</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem" }}>How I Work</h2>
        </div>

        {/* Main quote */}
        <div className="bento-card" style={{ padding: "2.5rem", marginBottom: "1rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, right: 0, width: "16rem", height: "16rem", background: "rgba(78,222,163,0.03)", borderRadius: "50%", transform: "translate(4rem, -4rem)", pointerEvents: "none" }} />
          <div style={{ position: "relative" }}>
            <p style={{ fontFamily: "var(--font-jetbrains), monospace", color: "#4EDEA3", fontSize: "13px", marginBottom: "1rem" }}>
              <span style={{ color: "#A3A3A3" }}>$ cat</span> philosophy.md
            </p>
            <blockquote style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.625rem)", fontWeight: 600, color: "white", lineHeight: 1.5, maxWidth: "48rem" }}>
              &ldquo;I don&apos;t just write code; I focus on business logic. Whether we are building a product from scratch, rescuing a slow database, or automating a manual workflow, my priority is delivering a{" "}
              <span style={{ color: "#4EDEA3" }}>stable, scalable system</span>{" "}
              that accelerates your time-to-market.&rdquo;
            </blockquote>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "1.5rem" }}>
              <div style={{ width: "2rem", height: "1px", background: "#4EDEA3" }} />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#A3A3A3" }}>Hassan Raza</span>
            </div>
          </div>
        </div>

        {/* Principles grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
          {principles.map((p, i) => (
            <div key={i} className="bento-card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ fontSize: "1.5rem" }}>{p.icon}</span>
                <h3 style={{ fontWeight: 600, color: "white" }}>{p.title}</h3>
              </div>
              <p style={{ fontSize: "0.875rem", color: "#c4c7c8", lineHeight: 1.7 }}>{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
