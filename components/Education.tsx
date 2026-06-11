"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal, Stagger, revealItem } from "./Reveal";

const education = [
  {
    degree: "BS Software Engineering",
    institution: "Sindh Madressatul Islam University (SMIU)",
    type: "degree",
  },
];

const certifications = [
  {
    title: "Big Data Analytics",
    issuer: "IBA Karachi",
  },
  {
    title: "Web App Development",
    issuer: "Saylani Mass IT Training (SMIT)",
  },
  {
    title: "Intro to Modern AI",
    issuer: "Saylani Welfare",
  },
];

export default function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="section" style={{ scrollMarginTop: "5rem" }}>
      <div className="container-main">
        <Reveal className="section-header">
          <span className="text-label" style={{ color: "#525252" }}>education</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem", letterSpacing: "-0.02em" }}>
            Education & Certifications
          </h2>
        </Reveal>

        <Stagger style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "#1a1a1a", borderRadius: "10px", overflow: "hidden" }}>
          {/* Education */}
          <motion.div variants={revealItem} whileHover={reduceMotion ? undefined : { y: -4 }} style={{ background: "#0f0f0f", padding: "2rem" }}>
            <span className="text-label" style={{ color: "#525252", marginBottom: "1.25rem", display: "block" }}>
              Degree
            </span>
            {education.map((ed, i) => (
              <div key={i} style={{ marginTop: "0.75rem" }}>
                <p style={{ fontWeight: 600, color: "#e5e2e1", fontSize: "15px", lineHeight: 1.4 }}>{ed.degree}</p>
                <p style={{ color: "#525252", fontSize: "13px", fontFamily: "var(--font-jetbrains), monospace", marginTop: "0.25rem" }}>
                  {ed.institution}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Certifications */}
          <motion.div variants={revealItem} whileHover={reduceMotion ? undefined : { y: -4 }} style={{ background: "#0f0f0f", padding: "2rem" }}>
            <span className="text-label" style={{ color: "#525252", marginBottom: "1.25rem", display: "block" }}>
              Certifications
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.75rem" }}>
              {certifications.map((cert, i) => (
                <div key={i}>
                  <p style={{ fontWeight: 500, color: "#e5e2e1", fontSize: "14px" }}>{cert.title}</p>
                  <p style={{ color: "#525252", fontSize: "12px", fontFamily: "var(--font-jetbrains), monospace", marginTop: "2px" }}>
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </Stagger>
      </div>
    </section>
  );
}
