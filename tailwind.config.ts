import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        bone: "#F5F5F5",
        ash: "#9CA3AF",
        glass: "rgba(255,255,255,0.04)",
        hairline: "rgba(255,255,255,0.08)",
        electric: "#5EE6FF",
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      letterSpacing: {
        tightest: "-0.06em",
        ultratight: "-0.045em",
      },
      boxShadow: {
        glow: "0 0 60px rgba(94,230,255,0.15)",
        ring: "inset 0 0 0 1px rgba(255,255,255,0.08)",
      },
      backgroundImage: {
        "radial-spot":
          "radial-gradient(ellipse at center, rgba(94,230,255,0.18), rgba(5,5,5,0) 60%)",
        "grid-fade":
          "linear-gradient(to bottom, rgba(5,5,5,0) 0%, rgba(5,5,5,1) 90%)",
      },
      animation: {
        "float-slow": "float 14s ease-in-out infinite",
        "spin-slow": "spin 30s linear infinite",
        "pulse-soft": "pulseSoft 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-12px,0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.95" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
