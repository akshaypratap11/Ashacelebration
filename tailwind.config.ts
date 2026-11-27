import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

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
        // Core 3-variable theme tokens (switch full site to black-white by modifying these 3 in globals.css)
        brand: {
          DEFAULT: "color-mix(in srgb, var(--color-brand, #3e0c16) calc(<alpha-value> * 100%), transparent)",
          soft: "color-mix(in srgb, var(--color-brand-soft, #f4efe8) calc(<alpha-value> * 100%), transparent)",
        },
        accent: {
          DEFAULT: "color-mix(in srgb, var(--color-accent, #b8893b) calc(<alpha-value> * 100%), transparent)",
          foreground: "color-mix(in srgb, var(--color-brand, #3e0c16) calc(<alpha-value> * 100%), transparent)",
        },

        // Royal warmth, editorial design tokens mapped to 3-variable system
        maroon: {
          DEFAULT: "color-mix(in srgb, var(--color-brand, #3e0c16) calc(<alpha-value> * 100%), transparent)",
          primary: "color-mix(in srgb, var(--color-brand, #3e0c16) calc(<alpha-value> * 100%), transparent)",
          dark: "color-mix(in srgb, var(--color-brand, #3e0c16) calc(<alpha-value> * 100%), transparent)",
        },
        gold: {
          DEFAULT: "color-mix(in srgb, var(--color-accent, #b8893b) calc(<alpha-value> * 100%), transparent)",
          light: "color-mix(in srgb, var(--color-accent, #b8893b) 80%, white)",
          pale: "color-mix(in srgb, var(--color-accent, #b8893b) 25%, var(--color-brand-soft, #f4efe8))",
        },
        ivory: {
          DEFAULT: "color-mix(in srgb, var(--color-brand-soft, #f4efe8) calc(<alpha-value> * 100%), transparent)",
          dark: "color-mix(in srgb, var(--color-brand-soft, #f4efe8) 92%, var(--color-brand, #3e0c16))",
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
        card: {
          DEFAULT: "#FAF5EC",
          foreground: "#2A2320",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "Cinzel", "serif"],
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
        card: "var(--radius-card, 1.25rem)",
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
  plugins: [tailwindcssAnimate],
};

export default config;
