import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep ink navy — the agency's primary colour (premium, trustworthy,
        // deliberately NOT the dental clinics' petrol, plum, navy-blue or
        // terracotta). Brass gold CTA.
        navy: {
          50: "#f2f5f7",
          100: "#dfe6ea",
          200: "#bccbd4",
          300: "#8ba3b1",
          400: "#5d7a8d",
          500: "#3d5a6e",
          600: "#2a4356",
          700: "#1d3244",
          800: "#142434",
          900: "#0d1b2a",
          950: "#081220",
        },
        // Brass gold — the accent (buttons, highlights, keylines).
        accent: {
          DEFAULT: "#b98a2f",
          dark: "#9a7424",
          light: "#f7efdd",
        },
        gold: "#c9a227",
        brass: "#b98a2f",
        ice: "#faf8f4",
        mist: "#f0ebe1",
        stone: "#f7f4ee",
        ink: "#16222e",
        muted: "#55636f",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Georgia"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
