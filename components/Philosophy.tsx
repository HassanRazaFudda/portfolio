"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, revealItem } from "./Reveal";

const principles = [
  { icon: "SYS", title: "Architecture First", description: "I design systems before I write code. Every service, every schema, every API contract is planned for the future state your product needs to reach." },
  { icon: "ROI", title: "Business Logic Over Features", description: "I focus on delivering outcomes that accelerate your time-to-market. A well-designed backend that handles 50K users is not just a feature; it is a business asset." },
  { icon: "AI", title: "AI as Infrastructure", description: "I treat AI models as infrastructure components, not magic boxes. That means fallback strategies, rate limiting, and prompt engineering that works in production." },
  { icon: "UP", title: "Zero-Downtime Standards", description: "Whether migrating 22 database collections or deploying a new service, I plan for zero disruption. Your users should not know a deployment happened." },
];

export default function Philosophy() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="philosophy" className="section">
      <div className="container-main">
        <Reveal className="section-header">
          <span className="text-label" style={{ color: "#A3A3A3" }}>{"// the README"}</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem" }}>How I Work</h2>
        </Reveal>

        <Reveal>
          <motion.div
            className="bento-card"
            whileHover={reduceMotion ? undefined : { y: -4, borderColor: "#3a3a3a" }}
            style={{ padding: "2.5rem", marginBottom: "1rem", position: "relative", overflow: "hidden" }}
          >
            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? undefined : { opacity: [0.18, 0.34, 0.18] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: "absolute", top: 0, right: 0, width: "16rem", height: "16rem", background: "rgba(78,222,163,0.03)", borderRadius: "50%", transform: "translate(4rem, -4rem)", pointerEvents: "none" }}
            />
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
          </motion.div>
        </Reveal>

        <Stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
          {principles.map((p) => (
            <motion.div
              key={p.title}
              variants={revealItem}
              className="bento-card"
              whileHover={reduceMotion ? undefined : { y: -6, borderColor: "#4EDEA3", boxShadow: "0 20px 52px rgba(78,222,163,0.08)" }}
              style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "2rem", height: "2rem", borderRadius: "6px", background: "#262626", color: "#4EDEA3", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", fontWeight: 700 }}>{p.icon}</span>
                <h3 style={{ fontWeight: 600, color: "white" }}>{p.title}</h3>
              </div>
              <p style={{ fontSize: "0.875rem", color: "#c4c7c8", lineHeight: 1.7 }}>{p.description}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
