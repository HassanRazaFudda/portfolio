"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#work", label: "projects" },
  { href: "#experience", label: "experience" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hiredHovered, setHiredHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "rgba(10,10,10,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #262626" : "none",
      }}
    >
      <div
        className="container-main"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "1rem",
          paddingBottom: "1rem",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{ display: "flex", alignItems: "center", gap: "6px", textDecoration: "none" }}
        >
          <span
            style={{
              fontFamily: "var(--font-jetbrains), 'JetBrains Mono', monospace",
              fontSize: "14px",
              fontWeight: 700,
              color: "#4EDEA3",
            }}
          >
            ROOT@PORTFOLIO:~#
          </span>
          <span style={{ fontFamily: "monospace", color: "#4EDEA3", opacity: 0.9 }}>█</span>
        </a>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="nav-desktop"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "14px",
                color: "#A3A3A3",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#4EDEA3")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#A3A3A3")}
            >
              {link.label}
            </a>
          ))}

          {/* CTA Button */}
          <a
            href="#contact"
            id="nav-cta"
            style={{
              fontFamily: "var(--font-jetbrains), 'JetBrains Mono', monospace",
              fontSize: "13px",
              fontWeight: 500,
              padding: "8px 18px",
              border: "1px solid #4EDEA3",
              borderRadius: "6px",
              color: hiredHovered ? "#0A0A0A" : "#4EDEA3",
              backgroundColor: hiredHovered ? "#4EDEA3" : "transparent",
              textDecoration: "none",
              transition: "all 0.2s ease",
              display: "inline-block",
              cursor: "pointer",
            }}
            onMouseEnter={() => setHiredHovered(true)}
            onMouseLeave={() => setHiredHovered(false)}
          >
            $ hire --me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="nav-mobile-toggle"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "none",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px" }} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(10,10,10,0.99)",
            borderBottom: "1px solid #262626",
            padding: "1rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "var(--font-jetbrains), monospace",
                fontSize: "14px",
                color: "#A3A3A3",
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: "var(--font-jetbrains), monospace",
              fontSize: "13px",
              padding: "10px 16px",
              border: "1px solid #4EDEA3",
              color: "#4EDEA3",
              borderRadius: "6px",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            $ hire --me
          </a>
        </div>
      )}
    </nav>
  );
}
