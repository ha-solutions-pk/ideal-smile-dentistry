import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm espresso — the clinic's primary colour (editorial luxury:
        // ivory + espresso + champagne gold; deliberately NOT the previous
        // clinics' forest green, plum, navy, terracotta, petrol,
        // slate/teal or indigo). The token names stay the same as the
        // scaffold so shared components work unchanged.
        navy: {
          50: "#f7f2e9",
          100: "#efe7d6",
          200: "#e0d2b6",
          300: "#cbb493",
          400: "#b3946a",
          500: "#a07e4e",
          600: "#8a6a3e",
          700: "#6f5433",
          800: "#3a2f22",
          900: "#241d14",
          950: "#171208",
        },
        // Champagne gold — the accent (buttons, highlights), used sparingly.
        accent: {
          DEFAULT: "#b08d3e",
          dark: "#8f7130",
          light: "#f6edda",
        },
        gold: "#c9a227",
        ice: "#faf7f1",
        mist: "#f3ecdf",
        ink: "#211c15",
        muted: "#5d5546",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Inter"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
