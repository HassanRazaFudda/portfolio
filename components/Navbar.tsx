"use client";

import { useEffect, useState } from "react";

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

    handleScroll();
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
        transition: "background-color 0.3s ease",
        backgroundColor: scrolled || mobileOpen ? "rgba(10,10,10,0.98)" : "rgba(10,10,10,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #262626",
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
        <a
          href="#"
          aria-label="Hassan Raza portfolio home"
          style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0, textDecoration: "none" }}
        >
          <span
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "7px",
              background: "#4EDEA3",
              color: "#0A0A0A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontFamily: "var(--font-jetbrains), 'JetBrains Mono', monospace",
              fontSize: "11px",
              fontWeight: 800,
            }}
          >
            HR
          </span>
          <span
            className="nav-logo-text"
            style={{
              fontFamily: "var(--font-jetbrains), 'JetBrains Mono', monospace",
              fontSize: "14px",
              fontWeight: 700,
              color: "#4EDEA3",
              whiteSpace: "nowrap",
            }}
          >
            ROOT@PORTFOLIO:~#
          </span>
          <span className="nav-cursor" style={{ fontFamily: "monospace", color: "#4EDEA3", opacity: 0.9 }}>
            _
          </span>
        </a>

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
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#4EDEA3")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A3A3A3")}
            >
              {link.label}
            </a>
          ))}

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

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-controls="mobile-navigation"
          aria-expanded={mobileOpen}
          className="nav-mobile-toggle"
          style={{
            alignItems: "center",
            justifyContent: "center",
            width: "40px",
            height: "40px",
            background: "#171717",
            border: "1px solid #262626",
            borderRadius: "8px",
            cursor: "pointer",
            padding: 0,
            display: "none",
          }}
        >
          <div style={{ position: "relative", width: "20px", height: "14px" }}>
            <span style={{ position: "absolute", left: 0, top: mobileOpen ? "6px" : 0, display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px", transform: mobileOpen ? "rotate(45deg)" : "none", transition: "all 0.2s" }} />
            <span style={{ position: "absolute", left: 0, top: "6px", display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px", opacity: mobileOpen ? 0 : 1, transition: "opacity 0.2s" }} />
            <span style={{ position: "absolute", left: 0, top: mobileOpen ? "6px" : "12px", display: "block", width: "20px", height: "1.5px", background: "#A3A3A3", borderRadius: "1px", transform: mobileOpen ? "rotate(-45deg)" : "none", transition: "all 0.2s" }} />
          </div>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          style={{
            background: "rgba(10,10,10,0.99)",
            borderBottom: "1px solid #262626",
            boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
            padding: "0.75rem 1.5rem 1.25rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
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
                padding: "0.75rem 0",
                borderBottom: "1px solid #171717",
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
              background: "rgba(78,222,163,0.08)",
              color: "#4EDEA3",
              borderRadius: "6px",
              textDecoration: "none",
              textAlign: "center",
              marginTop: "0.25rem",
            }}
          >
            $ hire --me
          </a>
        </div>
      )}
    </nav>
  );
}
