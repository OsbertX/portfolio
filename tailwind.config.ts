import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      colors: {
        ink: "#080b14",
        panel: "#101625",
        line: "rgba(148, 163, 184, 0.16)",
        electric: "#69a7ff",
        violet: "#a78bfa"
      },
      boxShadow: {
        glow: "0 0 60px rgba(74, 144, 255, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
