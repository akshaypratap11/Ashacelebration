import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Royal warmth, editorial design tokens
        maroon: {
          DEFAULT: "#5B1220",
          primary: "#5B1220",
          dark: "#3E0C16",
        },
        gold: {
          DEFAULT: "#B8893B",
          light: "#D9B36A",
          pale: "#EFE0BE",
        },
        ivory: {
          DEFAULT: "#FAF5EC",
          dark: "#F0E7D6",
        },
        ink: {
          DEFAULT: "#2A2320",
          text: "#2A2320",
        },

        // Semantic bindings mapped to editorial tokens
        border: "rgba(184, 137, 59, 0.22)", // Gold hairline
        input: "rgba(184, 137, 59, 0.3)",
        ring: "#B8893B",
        background: "#FAF5EC",
        foreground: "#2A2320",
        primary: {
          DEFAULT: "#5B1220",
          foreground: "#FAF5EC",
        },
        secondary: {
          DEFAULT: "#B8893B",
          foreground: "#2A2320",
        },
        muted: {
          DEFAULT: "#F0E7D6",
          foreground: "#5A4F4A",
        },
        accent: {
          DEFAULT: "#EFE0BE",
          foreground: "#3E0C16",
        },
        card: {
          DEFAULT: "#FAF5EC",
          foreground: "#2A2320",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "DM Sans", "-apple-system", "sans-serif"],
        hindi: ["var(--font-hindi)", "Tiro Devanagari Hindi", "serif"],
      },
      fontSize: {
        display: [
          "clamp(2.5rem, 5vw + 1rem, 4.5rem)",
          { lineHeight: "1.08", letterSpacing: "-0.01em" },
        ],
        h1: [
          "clamp(2rem, 3.5vw + 0.8rem, 3.25rem)",
          { lineHeight: "1.15", letterSpacing: "-0.01em" },
        ],
        h2: [
          "clamp(1.5rem, 2.5vw + 0.5rem, 2.25rem)",
          { lineHeight: "1.2" },
        ],
        h3: [
          "clamp(1.25rem, 1.5vw + 0.5rem, 1.65rem)",
          { lineHeight: "1.3" },
        ],
        body: [
          "clamp(0.9375rem, 0.4vw + 0.85rem, 1.0625rem)",
          { lineHeight: "1.65" },
        ],
        small: [
          "clamp(0.8125rem, 0.2vw + 0.75rem, 0.875rem)",
          { lineHeight: "1.5" },
        ],
        eyebrow: [
          "clamp(0.6875rem, 0.2vw + 0.625rem, 0.75rem)",
          { letterSpacing: "0.22em", lineHeight: "1.4" },
        ],
      },
      borderRadius: {
        DEFAULT: "2px",
        none: "0px",
        sm: "1px",
        md: "2px",
        lg: "2px",
        full: "9999px",
      },
      maxWidth: {
        editorial: "1280px",
      },
      borderWidth: {
        hairline: "1px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
