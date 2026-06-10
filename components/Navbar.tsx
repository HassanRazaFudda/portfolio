"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "#work", label: "work" },
  { href: "#stack", label: "stack" },
  { href: "#experience", label: "experience" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#262626]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-mono text-sm font-bold text-[#4EDEA3] group-hover:text-[#4EDEA3]/80 transition-colors">
            ROOT@PORTFOLIO:~#
          </span>
          <span className="font-mono text-sm text-[#4EDEA3] animate-pulse">█</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-[#A3A3A3] hover:text-[#4EDEA3] transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#4EDEA3] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#contact"
            id="nav-cta"
            className="font-mono text-sm px-4 py-2 border border-[#4EDEA3] text-[#4EDEA3] rounded hover:bg-[#4EDEA3] hover:text-[#0A0A0A] transition-all duration-200 font-medium"
          >
            $ hire --me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-px bg-[#A3A3A3] transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-px bg-[#A3A3A3] transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-px bg-[#A3A3A3] transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0A0A]/98 border-b border-[#262626] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-sm text-[#A3A3A3] hover:text-[#4EDEA3] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-sm px-4 py-2 border border-[#4EDEA3] text-[#4EDEA3] rounded hover:bg-[#4EDEA3] hover:text-[#0A0A0A] transition-all text-center"
          >
            $ hire --me
          </a>
        </div>
      )}
    </nav>
  );
}
