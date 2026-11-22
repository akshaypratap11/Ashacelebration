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
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Luxury Indian Wedding Warm Editorial Palette
        ivory: {
          50: "#FCFBF8",
          100: "#F9F6EE",
          200: "#F3EDE0",
          300: "#E9DFCE",
          400: "#D6C6AF",
          DEFAULT: "#F9F6EE",
        },
        parchment: "#F5EFE6",
        gold: {
          50: "#FAF7EE",
          100: "#F4ECD4",
          200: "#E9D8A2",
          300: "#DEC272",
          400: "#D4AF37", // Royal metallic gold
          500: "#C59B27", // Antique celebration gold
          600: "#A97F1B",
          700: "#866113",
          800: "#694B12",
          DEFAULT: "#C59B27",
        },
        crimson: {
          50: "#FAF0F1",
          100: "#F6DDDF",
          200: "#EEB8BD",
          300: "#E08992",
          400: "#CD5561",
          500: "#B32C3A",
          600: "#911D29",
          700: "#751520", // Deep royal sindoor / maroon
          800: "#5E1119",
          DEFAULT: "#751520",
        },
        forest: {
          50: "#F1F6F3",
          100: "#DEECE3",
          200: "#BDD8C7",
          500: "#2A523E",
          700: "#1A3628",
          800: "#13271D",
          DEFAULT: "#1A3628",
        },
        ink: {
          50: "#F6F5F4",
          100: "#EBE9E7",
          200: "#D5D1CD",
          400: "#8B847E",
          600: "#4A4541",
          700: "#2E2A27",
          800: "#1D1A18",
          900: "#12100F",
          DEFAULT: "#1D1A18",
        },
        // shadcn compatible semantic tokens
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        serif: [
          "Cinzel",
          "Playfair Display",
          "Cormorant Garamond",
          "Georgia",
          "serif",
        ],
        sans: [
          "Plus Jakarta Sans",
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        hindi: [
          "Rozha One",
          "Noto Serif Devanagari",
          "Tiro Devanagari Hindi",
          "serif",
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gold-shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "gold-shimmer": "gold-shimmer 4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
