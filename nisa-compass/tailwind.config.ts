import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg)",
        foreground: "var(--text)",
        primary: "var(--primary)",
        surface: "var(--surface)",
        positive: "var(--positive)",
        negative: "var(--negative)",
        neutral: "var(--neutral)",
      },
      fontFamily: {
        sans: ["var(--font-noto)", "sans-serif"],
        number: ["var(--font-dm)", "sans-serif"],
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        confetti: {
          "0%": { opacity: "1", transform: "translateY(0) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translateY(-100px) rotate(720deg)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
        "fade-in-up-1": "fadeInUp 0.5s ease-out 0.1s forwards",
        "fade-in-up-2": "fadeInUp 0.5s ease-out 0.2s forwards",
        "fade-in-up-3": "fadeInUp 0.5s ease-out 0.3s forwards",
        confetti: "confetti 1s ease-out forwards",
        blink: "blink 1s step-end infinite",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
