"use client";

const stackCategories = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Express.js"],
  },
  {
    label: "Databases",
    items: ["MongoDB (Atlas)", "PostgreSQL", "Supabase"],
  },
  {
    label: "Cloud & Tools",
    items: ["AWS", "Render", "GitHub Copilot Pro", "Git"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3"],
  },
  {
    label: "AI Integrations",
    items: ["OpenAI API", "Claude API", "Prompt Engineering"],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="section" style={{ scrollMarginTop: "5rem" }}>
      <div className="container-main">
        <div className="section-header">
          <span className="text-label" style={{ color: "#525252" }}>stack</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem", letterSpacing: "-0.02em" }}>
            Tech Stack
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {stackCategories.map((cat, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "160px 1fr",
                gap: "2rem",
                alignItems: "start",
                padding: "1.25rem 0",
                borderBottom: i < stackCategories.length - 1 ? "1px solid #1a1a1a" : "none",
              }}
            >
              {/* Label */}
              <span
                style={{
                  fontFamily: "var(--font-jetbrains), monospace",
                  fontSize: "12px",
                  color: "#525252",
                  paddingTop: "4px",
                }}
              >
                {cat.label}
              </span>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {cat.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "var(--font-jetbrains), monospace",
                      fontSize: "12px",
                      padding: "4px 10px",
                      border: "1px solid #262626",
                      color: "#a3a3a3",
                      borderRadius: "4px",
                      transition: "border-color 0.15s, color 0.15s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "#4EDEA3";
                      (e.currentTarget as HTMLElement).style.color = "#4EDEA3";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "#262626";
                      (e.currentTarget as HTMLElement).style.color = "#a3a3a3";
                    }}
                  >
                    {item}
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
