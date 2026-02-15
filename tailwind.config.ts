import type { Config } from "tailwindcss";

const config: Config = {
  // IMPORTANT: Ensure these paths match your folder structure exactly
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          black: "#0b0a09",
          amber: "#3a78e3", // THE ACCENT
          "amber-muted": "rgba(35, 174, 189, 0.15)",
          zinc: "#27272a",
        },
      },
    },
  },
  plugins: [],
};
export default config;