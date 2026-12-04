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
        'merfy-bg': '#F7F6FA',
        'merfy-warm': '#FFF9F4',
        'merfy-navy': '#161F3D',
        'merfy-slate': '#5A647B',
        'merfy-orange': '#F97316',
        'merfy-coral': '#FB7185',
        'merfy-indigo': '#5B4CE6',
        'merfy-purple': '#8B5CF6',
        'merfy-emerald': '#10B981',
        'merfy-blue': '#3B82F6',
        'merfy-amber': '#F59E0B',
        'merfy-pink': '#EC4899',

        background: "#F7F6FA",
        surface: "#FFFFFF",
        primary: "#F97316",
        secondary: "#5B4CE6",
        border: "#E5E7EB",
        text: {
          primary: "#161F3D",
          secondary: "#5A647B",
          muted: "#8C95AA",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        'card-soft': '0 6px 24px -6px rgba(22, 31, 61, 0.08), 0 1px 4px rgba(22, 31, 61, 0.04)',
        'sheet': '0 20px 60px -15px rgba(22, 31, 61, 0.12), 0 4px 16px rgba(22, 31, 61, 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
