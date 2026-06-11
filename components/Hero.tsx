"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import gsap from "gsap";

const CODE_SNIPPET = `<span style="color:#6b7280">// Aggregation pipeline - booking metrics</span>
<span style="color:#4EDEA3">async</span> <span style="color:#a3defe">getBookingMetrics</span>(eventId: <span style="color:#fca5a5">string</span>) {
  <span style="color:#4EDEA3">const</span> pipeline = [
    { <span style="color:#a3defe">$match</span>: { eventId, status: <span style="color:#fca5a5">'confirmed'</span> } },
    { <span style="color:#a3defe">$group</span>: {
        _id: <span style="color:#fca5a5">'$userId'</span>,
        totalSpent: { <span style="color:#a3defe">$sum</span>: <span style="color:#fca5a5">'$amount'</span> },
        lastBooking: { <span style="color:#a3defe">$max</span>: <span style="color:#fca5a5">'$createdAt'</span> }
    }},
    { <span style="color:#a3defe">$sort</span>: { totalSpent: <span style="color:#fca5a5">-1</span> } },
    { <span style="color:#a3defe">$limit</span>: <span style="color:#fca5a5">500</span> }
  ];
  <span style="color:#4EDEA3">return</span> <span style="color:#4EDEA3">await</span> <span style="color:#fca5a5">this</span>.db.<span style="color:#a3defe">aggregate</span>(pipeline);
}`;

const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-accent-line",
        { scaleX: 0, opacity: 0, transformOrigin: "left center" },
        { scaleX: 1, opacity: 1, duration: 0.9, delay: 0.35, ease: "power3.out" }
      );

      gsap.to(".hero-code-glow", {
        opacity: 0.42,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const handleCodeMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !codeRef.current) return;

    const rect = codeRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(codeRef.current, {
      rotationY: x * 9,
      rotationX: y * -7,
      y: -4,
      transformPerspective: 900,
      transformOrigin: "center",
      duration: 0.55,
      ease: "power3.out",
    });
  };

  const resetCode = () => {
    if (reduceMotion || !codeRef.current) return;

    gsap.to(codeRef.current, {
      rotationY: 0,
      rotationX: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.55)",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: "6rem", overflow: "hidden" }}
    >
      <div className="container-main">
        <div className="grid-2" style={{ perspective: "1000px" }}>
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <motion.span
              variants={heroItem}
              style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#4EDEA3", letterSpacing: "0.05em" }}
            >
              &gt; whoami
            </motion.span>

            <motion.div variants={heroItem}>
              <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontWeight: 700, color: "white", lineHeight: 1.1, letterSpacing: "0" }}>
                Hassan{" "}
                <span style={{ background: "linear-gradient(135deg, #4EDEA3, #a3defe)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Raza
                </span>
                , Senior Node.js Developer.
              </h1>
              <div className="hero-accent-line" style={{ width: "9rem", height: "2px", background: "#4EDEA3", marginTop: "1rem", opacity: 0 }} />
            </motion.div>

            <motion.h2
              variants={heroItem}
              style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)", fontWeight: 500, color: "#c4c7c8", lineHeight: 1.4, letterSpacing: "0" }}
            >
              Backend Engineer &amp; Software Architect for scalable APIs, databases, and AI integrations
            </motion.h2>

            <motion.p variants={heroItem} style={{ color: "#737373", lineHeight: 1.75, maxWidth: "34rem", fontSize: "15px" }}>
              I build production-ready Node.js and NestJS backends, optimize MongoDB and PostgreSQL workloads, design REST APIs, and integrate AI workflows for enterprise applications. Currently leading backend development at{" "}
              <span style={{ color: "#e5e2e1" }}>TapTap Technologies</span>.
            </motion.p>

            <motion.div
              variants={heroItem}
              className="bento-card"
              whileHover={reduceMotion ? undefined : { y: -2, borderColor: "#4EDEA3" }}
              transition={{ duration: 0.2 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", padding: "0.625rem 1rem", width: "fit-content" }}
            >
              <div
                className="pulse-glow"
                style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4EDEA3", flexShrink: 0 }}
              />
              <span style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#a3a3a3" }}>
                Available for new projects
              </span>
            </motion.div>

            <motion.div variants={heroItem} style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
              <motion.a
                href="#contact"
                id="hero-cta-primary"
                whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02, boxShadow: "0 16px 38px rgba(78,222,163,0.24)" }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                style={{
                  padding: "0.75rem 1.5rem",
                  background: "#4EDEA3",
                  color: "#0A0A0A",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                Discuss Your Project
              </motion.a>
              <motion.a
                href="#work"
                id="hero-cta-secondary"
                whileHover={reduceMotion ? undefined : { y: -3, borderColor: "#4EDEA3", color: "#e5e2e1" }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                style={{
                  padding: "0.75rem 1.5rem",
                  border: "1px solid #262626",
                  color: "#a3a3a3",
                  borderRadius: "6px",
                  fontWeight: 500,
                  fontSize: "14px",
                  textDecoration: "none",
                }}
              >
                View Projects
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            ref={codeRef}
            className="code-window"
            initial={reduceMotion ? false : { opacity: 0, y: 36, rotateX: -8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
            onMouseMove={handleCodeMove}
            onMouseLeave={resetCode}
            style={{
              boxShadow: "0 24px 80px rgba(0,0,0,0.45)",
              position: "relative",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            <div className="hero-code-glow" style={{ position: "absolute", inset: "-1px", border: "1px solid rgba(78,222,163,0.35)", borderRadius: "0.75rem", pointerEvents: "none", opacity: 0.18 }} />
            <div className="code-titlebar">
              <div className="dot-red" />
              <div className="dot-yellow" />
              <div className="dot-green" />
              <span style={{ marginLeft: "0.5rem", fontFamily: "var(--font-jetbrains), monospace", fontSize: "12px", color: "#525252" }}>
                metrics.service.ts
              </span>
            </div>
            <div style={{ padding: "1.5rem", overflowX: "auto" }}>
              <pre
                style={{ fontFamily: "var(--font-jetbrains), monospace", fontSize: "13px", color: "#c4c7c8", lineHeight: 1.75 }}
                dangerouslySetInnerHTML={{ __html: CODE_SNIPPET }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
