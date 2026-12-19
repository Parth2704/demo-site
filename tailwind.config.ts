import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: v("--c-brand"), contrast: v("--c-brand-contrast") },
        accent: v("--c-accent"),
        bg: v("--c-bg"),
        surface: v("--c-surface"),
        ink: v("--c-text"),
        muted: v("--c-muted"),
        line: v("--c-border"),
      },
    },
  },
  plugins: [],
};
export default config;
