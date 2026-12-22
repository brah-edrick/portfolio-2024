import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        canvas: "rgb(var(--bg-rgb) / <alpha-value>)",
        "pane-right": "rgb(var(--bg-right-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        "surface-subtle": "rgb(var(--surface-subtle-rgb) / <alpha-value>)",
        ink: "var(--ink)",
        "ink-secondary": "var(--ink-secondary)",
        "ink-muted": "var(--ink-muted)",
        hairline: "rgb(var(--border-rgb) / <alpha-value>)",
        "hairline-strong": "var(--border-strong)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-soft": "var(--accent-soft)",
        cta: "var(--cta)",
        "cta-hover": "var(--cta-hover)",
        "cta-ink": "var(--cta-ink)",
        "btn-secondary": "var(--btn-secondary)",
        "btn-secondary-hover": "var(--btn-secondary-hover)",
      },
    },
  },
  plugins: [],
};

export default config;
