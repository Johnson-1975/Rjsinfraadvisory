import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#161718",
          canvas: "#1f2021",
          surface: "#2a2b2d",
          elevated: "#34363a",
          line: "#45474b",
          text: "#f7f8f8",
          muted: "#b7bcc3",
          accent: "#dcff4f",
          accentSoft: "#c1ea42",
          cyan: "#38d7e8"
        }
      },
      fontFamily: {
        display: ["var(--font-heading)", "monospace"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        panel: "0 18px 45px rgba(0, 0, 0, 0.28)",
        glow: "0 0 0 1px rgba(220, 255, 79, 0.35), 0 14px 42px rgba(0, 0, 0, 0.4)"
      },
      backgroundImage: {
        hero: "radial-gradient(900px circle at 84% -8%, rgba(220,255,79,0.12), transparent 42%), radial-gradient(1200px circle at 14% 118%, rgba(56,215,232,0.12), transparent 40%), linear-gradient(152deg, #161718 0%, #1f2021 45%, #161718 100%)",
        grid: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)"
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)"
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem"
      },
      borderRadius: {
        "2.5xl": "1.375rem"
      }
    }
  },
  plugins: []
};

export default config;
