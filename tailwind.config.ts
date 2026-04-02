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
        display: ["var(--font-heading)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        panel: "0 20px 50px -12px rgba(0, 0, 0, 0.5)",
        glow: "0 0 20px -5px rgba(220, 255, 79, 0.45), 0 10px 30px -10px rgba(0, 0, 0, 0.6)",
        "neon-sm": "0 0 10px rgba(220, 255, 79, 0.3)",
        "neon-md": "0 0 20px rgba(220, 255, 79, 0.45)",
        "premium-card": "0 30px 80px -36px rgba(0, 0, 0, 0.75), 0 18px 40px -24px rgba(0, 0, 0, 0.48)"
      },
      backgroundImage: {
        hero: "radial-gradient(900px circle at 84% -8%, rgba(220,255,79,0.12), transparent 42%), radial-gradient(1200px circle at 14% 118%, rgba(56,215,232,0.12), transparent 40%), linear-gradient(152deg, #161718 0%, #1f2021 45%, #161718 100%)",
        grid: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))"
      },
      animation: {
        "drift-slow": "drift 20s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        "noise-jitter": "noise 0.2s infinite",
        "ring-draw": "ring-draw 1.5s ease-out forwards",
        "float-premium": "float-premium 9s cubic-bezier(0.22, 1, 0.36, 1) infinite"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" }
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" }
        },
        noise: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-1px, -1px)" },
          "30%": { transform: "translate(1px, 1px)" },
          "50%": { transform: "translate(-1px, 1px)" },
          "70%": { transform: "translate(1px, -1px)" },
          "90%": { transform: "translate(0, 1px)" }
        },
        "ring-draw": {
          from: { "stroke-dashoffset": "100" },
          to: { "stroke-dashoffset": "0" }
        },
        "float-premium": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" }
        }
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
        "premium-in-out": "cubic-bezier(0.76, 0, 0.24, 1)"
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
        "navbar-h": "4rem",
        "navbar-h-shrink": "3.5rem"
      },
      borderRadius: {
        "2.5xl": "1.375rem",
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};

export default config;
