"use client";

import { useState } from "react";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hassan-engr/", icon: "in", handle: "hassan-raza-dev" },
  { label: "GitHub", href: "https://github.com/HassanRazaFudda", icon: "gh", handle: "hassanraza" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~012827350606774644", icon: "up", handle: "Rising Talent" },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", details: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section" style={{ scrollMarginTop: "5rem" }}>
      <div className="container-main">
        <div className="section-header">
          <span className="text-label" style={{ color: "#A3A3A3" }}>// initiate connection</span>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, color: "white", marginTop: "0.5rem" }}>
            Ready to scale your product?
          </h2>
          <p style={{ color: "#A3A3A3", marginTop: "0.5rem", maxWidth: "36rem" }}>
            I&apos;m currently open to new projects and consultations. Let&apos;s hop on a 15-minute technical discovery call to see if we&apos;re a good fit.
          </p>
        </div>

        <div className="grid-contact">
          {/* Form */}
          <div className="bento-card" style={{ padding: "2rem" }}>
            {submitted ? (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "300px", gap: "1rem", textAlign: "center" }}>
                <div style={{ width: "4rem", height: "4rem", borderRadius: "50%", background: "rgba(78,222,163,0.1)", border: "1px solid rgba(78,222,163,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", color: "#4EDEA3" }}>
                  ✓
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "white" }}>Message Sent!</h3>
                <p style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#A3A3A3" }}>
                  <span style={{ color: "#4EDEA3" }}>STATUS:</span> Transmission received. I&apos;ll respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div>
                  <label className="text-label" style={{ color: "#A3A3A3", display: "block", marginBottom: "0.5rem" }} htmlFor="name">NAME</label>
                  <input id="name" type="text" required placeholder="Your name" className="form-input"
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div>
                  <label className="text-label" style={{ color: "#A3A3A3", display: "block", marginBottom: "0.5rem" }} htmlFor="email">EMAIL</label>
                  <input id="email" type="email" required placeholder="your@email.com" className="form-input"
                    value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-label" style={{ color: "#A3A3A3", display: "block", marginBottom: "0.5rem" }} htmlFor="details">PROJECT DETAILS</label>
                  <textarea id="details" required rows={5} placeholder="Tell me about your project..." className="form-input"
                    style={{ resize: "none" }} value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })} />
                </div>
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  style={{
                    marginTop: "0.5rem",
                    padding: "0.875rem 1.5rem",
                    background: loading ? "rgba(78,222,163,0.6)" : "#4EDEA3",
                    color: "#0A0A0A",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "14px",
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontFamily: "var(--font-jetbrains), monospace",
                    transition: "all 0.2s",
                    boxShadow: "0 4px 20px rgba(78,222,163,0.25)",
                  }}
                >
                  {loading ? "Sending..." : "$ send --message"}
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {/* Social links */}
            <div className="bento-card" style={{ padding: "1.5rem" }}>
              <span className="text-label" style={{ color: "#A3A3A3", marginBottom: "1rem" }}>QUICK CONNECT</span>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1rem" }}>
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`contact-${link.label.toLowerCase()}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem",
                      borderRadius: "8px",
                      border: "1px solid #262626",
                      textDecoration: "none",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "#4EDEA3";
                      (e.currentTarget as HTMLElement).style.background = "rgba(78,222,163,0.05)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "#262626";
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                    }}
                  >
                    <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "#262626", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "11px", fontWeight: 700, color: "#A3A3A3" }}>{link.icon}</span>
                    </div>
                    <div>
                      <p style={{ fontSize: "14px", color: "#e5e2e1", fontWeight: 500 }}>{link.label}</p>
                      <p style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#A3A3A3" }}>{link.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bento-card" style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <div className="pulse-glow" style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#4EDEA3", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4EDEA3" }}>Available</span>
              </div>
              <p style={{ fontSize: "14px", color: "#c4c7c8" }}>Open to remote contracts, part-time retainers, and project-based work.</p>
              <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #262626", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {[["RATE", "$30–50/hr"], ["TIMEZONE", "PKT (UTC+5)"], ["RESPONSE", "< 24hrs"]].map(([label, value]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="text-label" style={{ color: "#A3A3A3" }}>{label}</span>
                    <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: label === "RESPONSE" ? "#4EDEA3" : "white" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
