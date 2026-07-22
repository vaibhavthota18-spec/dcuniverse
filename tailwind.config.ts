import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cinzel", "Bebas Neue", "Georgia", "serif"],
        tech: ["Orbitron", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        cinematic: "0 24px 90px rgba(0,0,0,.45)",
        gold: "0 0 55px rgba(245, 195, 66, .25)",
        solar: "0 0 70px rgba(255, 255, 255, .22)"
      }
    }
  },
  plugins: []
};

export default config;
