import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        cobalt: "var(--cobalt)",
        signal: "var(--signal)",
        rule: "var(--rule)",
        muted: "var(--muted)",
        dark: "var(--dark)",
        "dark-ink": "var(--dark-ink)",
        "dark-muted": "var(--dark-muted)",
        "dark-rule": "var(--dark-rule)",
      },
      fontFamily: {
        display: "var(--font-display), 'Arial Narrow', sans-serif",
        sans: "var(--font-sans), 'Helvetica Neue', Arial, sans-serif",
        mono: "var(--font-mono), ui-monospace, monospace",
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1.1", letterSpacing: "0.1em" }],
        xs: ["0.6875rem", { lineHeight: "1.2", letterSpacing: "0.08em" }],
        sm: ["0.8125rem", { lineHeight: "1.4" }],
        base: ["1rem", { lineHeight: "1.55" }],
        lg: ["1.1875rem", { lineHeight: "1.5" }],
        xl: ["1.5rem", { lineHeight: "1.35" }],
        "2xl": ["2rem", { lineHeight: "1.2" }],
      },
      spacing: {
        frame: "10px",
        gutter: "clamp(1rem, 2.6vw, 2.5rem)",
        section: "clamp(5rem, 11vw, 10rem)",
      },
      screens: {
        xs: "480px",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        inout: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      maxWidth: {
        shell: "1560px",
      },
    },
  },
  plugins: [],
};

export default config;
