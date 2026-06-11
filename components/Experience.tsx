"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, revealItem } from "./Reveal";

const experiences = [
  {
    company: "TapTap Technologies",
    role: "Node.js Developer",
    duration: "Dec 2025 - Present",
    details:
      "Leading the core backend architecture. Developing robust APIs, managing database schemas, and ensuring scalable system performance across active deployments.",
    tags: ["Node.js", "REST APIs", "System Architecture"],
    active: true,
  },
  {
    company: "TurnBNB",
    role: "Freelance Backend Architect",
    duration: "Recent",
    details:
      "Designed and restructured backend systems. Managed complex cross-collection database migrations and established core engineering boilerplates for future scalability.",
    tags: ["MongoDB", "Migration", "Architecture"],
    active: false,
  },
  {
    company: "Assasa Tech",
    role: "Software Engineer",
    duration: null,
    details:
      "Developed backend features and maintained API integrations for internal and client-facing platforms, focusing on stability and code quality.",
    tags: ["Node.js", "API Integration", "PostgreSQL"],
    active: false,
  },
  {
    company: "Sybex Lab",
    role: "Software Engineer",
    duration: null,
    details:
      "Built and optimized REST APIs and backend workflows, handling server-side logic and database operations for scalable applications.",
    tags: ["Express.js", "REST APIs", "Databases"],
    active: false,
  },
  {
    company: "Digitli",
    role: "Software Engineer",
    duration: null,
    details:
      "Managed backend services for high-traffic environments, integrating third-party payment gateways and optimizing database queries for performance.",
    tags: ["Node.js", "Payment Gateways", "Query Optimization"],
    active: false,
  },
  {
    company: "Investor Lounge",
    role: "Freelance Frontend Developer",
    duration: "6 Months (Remote)",
    details:
      "Developed and optimized complex financial dashboards using React. Diagnosed and resolved UI rendering bottlenecks to handle large real-time data payloads efficiently.",
    tags: ["React", "Dashboards", "Performance"],
    active: false,
  },
  {
    company: "IBA Karachi",
    role: "Teaching Assistant",
    duration: "3-4 Months",
    details:
      "Assisted instructors and mentored students in core computer science concepts, grading technical assignments and providing hands-on debugging support.",
    tags: ["Teaching", "Computer Science", "Mentoring"],
    active: false,
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="section" style={{ scrollMarginTop: "5rem" }}>
      <div className="container-main">
        <Reveal className="section-header">
          <span className="text-label" style={{ color: "#525252" }}>experience</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem", letterSpacing: "-0.02em" }}>
            Work History
          </h2>
        </Reveal>

        <Stagger style={{ display: "grid", gridTemplateColumns: "1fr", gap: "0" }}>
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={revealItem}
              whileHover={reduceMotion ? undefined : { x: 6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 3fr",
                gap: "2rem",
                padding: "1.75rem 0",
                borderBottom: i < experiences.length - 1 ? "1px solid #1a1a1a" : "none",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  {exp.active && (
                    <div
                      className="pulse-glow"
                      style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4EDEA3", flexShrink: 0 }}
                    />
                  )}
                  <span style={{ fontWeight: 600, color: exp.active ? "#e5e2e1" : "#a3a3a3", fontSize: "14px" }}>
                    {exp.company}
                  </span>
                </div>
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#525252" }}>
                  {exp.role}
                </span>
                {exp.duration && (
                  <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", color: "#404040", marginTop: "0.25rem" }}>
                    {exp.duration}
                  </span>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                <p style={{ fontSize: "14px", color: "#737373", lineHeight: 1.7 }}>{exp.details}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                  {exp.tags.map((t) => (
                    <motion.span
                      key={t}
                      whileHover={reduceMotion ? undefined : { y: -2, color: "#4EDEA3", borderColor: "#4EDEA3" }}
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
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
