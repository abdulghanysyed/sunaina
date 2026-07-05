import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Fraunces'", "'Playfair Display'", "ui-serif", "Georgia", "serif"],
        sans: ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#07100c",
          900: "#0b1512",
          800: "#101c17",
          700: "#182722",
          600: "#25362f",
          500: "#3a4d45",
        },
        mist: {
          50: "#faf9f5",
          100: "#f2efe6",
          200: "#e5e0d2",
          300: "#c9c3ae",
        },
        forest: {
          950: "#0a1f16",
          900: "#0f2e20",
          800: "#154033",
          700: "#1c5240",
          600: "#256a52",
        },
        mint: {
          400: "#7fd9a8",
          500: "#5fc590",
          600: "#3fa873",
        },
        gold: {
          300: "#e3c589",
          400: "#d4af6a",
          500: "#c9a45c",
          600: "#b28a45",
        },
      },
      boxShadow: {
        soft: "0 1px 0 0 rgba(255,255,255,0.04) inset",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        glow: "glow 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
