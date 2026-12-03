import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'atelier-cream': '#FBF8F3',
        'atelier-parchment': '#F3ECE0',
        'atelier-stone': '#E2D9C8',
        'atelier-forest': '#143628',
        'atelier-moss': '#1F4D3A',
        'atelier-sage': '#4A6B5B',
        'atelier-gold': '#B8893A',
        'atelier-gold-light': '#F4E9D2',
        'atelier-ink': '#191D1A',
        'atelier-muted': '#55615B',

        background: "#FBF8F3",
        surface: "#FFFFFF",
        primary: "#143628",
        secondary: "#B8893A",
        border: "#E2D9C8",
        text: {
          primary: "#191D1A",
          secondary: "#55615B",
          muted: "#7D8781",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "Consolas", "monospace"],
      },
      boxShadow: {
        'editorial': '0 1px 2px rgba(20,54,40,0.04), 0 12px 32px -12px rgba(20,54,40,0.09)',
        'editorial-lg': '0 4px 12px rgba(20,54,40,0.06), 0 24px 48px -16px rgba(20,54,40,0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
