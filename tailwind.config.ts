import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        surface: "#141313",
        "surface-card": "#171717",
        "surface-elevated": "#201f1f",
        border: "#262626",
        "border-hover": "#3a3a3a",
        primary: "#FFFFFF",
        secondary: "#4EDEA3",
        "secondary-dim": "#2bb880",
        muted: "#A3A3A3",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#c4c7c8",
        "error-text": "#fca5a5",
        accent: "#a3defe",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-glow": "pulseGlow 2s infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
      },
      keyframes: {
        pulseGlow: {
          "0%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(78, 222, 163, 0.7)" },
          "70%": { transform: "scale(1)", boxShadow: "0 0 0 8px rgba(78, 222, 163, 0)" },
          "100%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(78, 222, 163, 0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
