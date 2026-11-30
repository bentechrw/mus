import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#EEF4EE", 100: "#DDE8DD", 600: "#2E7350", 700: "#245A3F",
          800: "#1B4330", 900: "#14301F", 950: "#0E2218",
        },
        sand: {
          50: "#FAF7F0", 100: "#F3EEE2", 200: "#E8DFCB", 300: "#D8CBAD", 500: "#A8946A",
        },
        straw: { 400: "#D6A93B", 500: "#B98A22" },
        bark: { 700: "#5B4630" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
