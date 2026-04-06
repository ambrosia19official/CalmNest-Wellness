import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — refined sage-teal
        brand: {
          50:  "#f0faf8",
          100: "#d9f2ed",
          200: "#b4e5db",
          300: "#7ecfc2",
          400: "#47b3a4",
          500: "#2d9689",
          600: "#23796e",
          700: "#1e6059",
          800: "#1b4d48",
          900: "#19403c",
        },
        // Neutral — warm stone
        neutral: {
          0:   "#ffffff",
          50:  "#faf9f7",
          100: "#f3f1ee",
          200: "#e8e4df",
          300: "#d5cfc8",
          400: "#b8b0a6",
          500: "#938a7f",
          600: "#726960",
          700: "#574f47",
          800: "#3d3830",
          900: "#221f1a",
        },
        // Accent — warm sand
        accent: {
          50:  "#fdf8f0",
          100: "#f9edd8",
          200: "#f3d9a8",
          300: "#ebc070",
          400: "#e0a33c",
          500: "#c8891f",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem", letterSpacing: "0.08em" }],
        xs:   ["0.75rem",  { lineHeight: "1.125rem" }],
        sm:   ["0.875rem", { lineHeight: "1.5rem" }],
        base: ["1rem",     { lineHeight: "1.75rem" }],
        lg:   ["1.125rem", { lineHeight: "1.875rem" }],
        xl:   ["1.25rem",  { lineHeight: "1.875rem" }],
        "2xl":["1.5rem",   { lineHeight: "2rem" }],
        "3xl":["1.875rem", { lineHeight: "2.375rem" }],
        "4xl":["2.25rem",  { lineHeight: "2.75rem", letterSpacing: "-0.02em" }],
        "5xl":["3rem",     { lineHeight: "3.5rem",  letterSpacing: "-0.03em" }],
        "6xl":["3.75rem",  { lineHeight: "4.25rem", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        sm:   "0.375rem",
        DEFAULT:"0.625rem",
        md:   "0.75rem",
        lg:   "1rem",
        xl:   "1.25rem",
        "2xl":"1.5rem",
        "3xl":"2rem",
        full: "9999px",
      },
      boxShadow: {
        xs:  "0 1px 2px 0 rgb(0 0 0 / 0.04)",
        sm:  "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        DEFAULT: "0 4px 6px -1px rgb(0 0 0 / 0.06), 0 2px 4px -2px rgb(0 0 0 / 0.04)",
        md:  "0 6px 16px -2px rgb(0 0 0 / 0.08), 0 2px 6px -2px rgb(0 0 0 / 0.04)",
        lg:  "0 16px 32px -4px rgb(0 0 0 / 0.10), 0 4px 8px -4px rgb(0 0 0 / 0.04)",
        xl:  "0 24px 48px -8px rgb(0 0 0 / 0.12)",
        "brand-sm": "0 2px 12px 0 rgb(45 150 137 / 0.20)",
        "brand":    "0 4px 20px 0 rgb(45 150 137 / 0.25)",
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter:  "-0.02em",
        tight:    "-0.01em",
        normal:   "0em",
        wide:     "0.025em",
        wider:    "0.05em",
        widest:   "0.1em",
        caps:     "0.12em",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(12px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.2s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
