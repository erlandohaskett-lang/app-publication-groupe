import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#16302b",
          moss: "#56735f",
          sand: "#f5efdf",
          leaf: "#d7f0d9",
          rose: "#fde1de"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(22, 48, 43, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
