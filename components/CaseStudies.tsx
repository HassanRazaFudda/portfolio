"use client";

const projects = [
  {
    tag: "Solution Architect, Full Stack",
    title: "Orbit",
    subtitle: "AI Marketing Platform",
    details:
      "Engineered the backend to automate social media campaigns. Integrated OpenRouter/Claude and Meta/LinkedIn APIs. Designed the prompting architecture to ensure strictly distinct tones and output structures for different client brands.",
    tech: ["Node.js", "PostgreSQL", "OpenRouter", "Claude API", "Meta API", "LinkedIn API"],
  },
  {
    tag: "Backend Engineer",
    title: "TicketBox",
    subtitle: "High-Traffic Ticketing Platform",
    details:
      "Restructured MongoDB DALs and aggregation pipelines for a high-traffic platform. Reduced complex data aggregation load times from minutes to under 10 seconds.",
    tech: ["Node.js", "MongoDB", "Aggregation Pipelines", "Redis"],
  },
  {
    tag: "Backend Engineer",
    title: "AI Advisor",
    subtitle: "AI-Powered Advisory Platform",
    details:
      "Built backend infrastructure and API layer for an AI-driven advisory application. Integrated language model APIs and designed the data flow architecture.",
    tech: ["Node.js", "OpenAI API", "REST APIs"],
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="section" style={{ scrollMarginTop: "5rem" }}>
      <div className="container-main">
        <div className="section-header">
          <span className="text-label" style={{ color: "#525252" }}>projects</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem", letterSpacing: "-0.02em" }}>
            Selected Projects
          </h2>
        </div>

        <div className="grid-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bento-card"
              style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {/* Role tag */}
              <span
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "11px",
                  color: "#4EDEA3",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {p.tag}
              </span>

              {/* Title */}
              <div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "white", letterSpacing: "-0.01em" }}>
                  {p.title}
                </h3>
                <p style={{ color: "#525252", fontSize: "13px", marginTop: "2px", fontFamily: "var(--font-jetbrains), monospace" }}>
                  {p.subtitle}
                </p>
              </div>

              {/* Description */}
              <p style={{ fontSize: "14px", color: "#737373", lineHeight: 1.7, flexGrow: 1 }}>
                {p.details}
              </p>

              {/* Tech tags */}
              <div
                style={{
                  paddingTop: "1rem",
                  borderTop: "1px solid #1a1a1a",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.375rem",
                }}
              >
                {p.tech.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "11px",
                      padding: "3px 8px",
                      border: "1px solid #1f1f1f",
                      color: "#525252",
                      borderRadius: "4px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
