import type { Config } from "tailwindcss";

/**
 * Design tokens live as CSS variables in app/globals.css and are mapped here,
 * so you can retheme the whole site from one place.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    screens: {
      xs: "360px",
      sm: "390px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        cream: "var(--color-cream)",
        brown: "var(--color-brown)",
        ink: "var(--color-ink)",
        tan: "var(--color-tan)",
        line: "var(--color-line)",
        teal: "var(--color-teal)",
        leaf: "var(--color-green)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      fontSize: {
        // Fluid type scale (360px -> 1920px)
        "display-hero": ["clamp(2.1rem, 0.6rem + 8vw, 9.5rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(3.25rem, 1.6rem + 9.2vw, 11.5rem)", { lineHeight: "0.9", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.5rem, 1.4rem + 5.6vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2rem, 1.2rem + 3.4vw, 4.75rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
        eyebrow: ["0.75rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      spacing: {
        gutter: "var(--gutter)",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        scrollcue: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        scrollcue: "scrollcue 1.8s cubic-bezier(0.22,1,0.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
