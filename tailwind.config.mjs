/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        background: "#05070D",
        surface: "#0B0F1A",
        border: "rgba(148, 163, 184, 0.16)",
        primary: "#3B82F6",
        secondary: "#8B5CF6",
        muted: "#94A3B8"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 20px rgba(59,130,246,0.4)",
        card: "0 24px 80px rgba(2, 6, 23, 0.45)"
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)"
      }
    },
  },
  plugins: [],
};
