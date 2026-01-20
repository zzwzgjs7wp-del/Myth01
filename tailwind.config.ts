import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff5ff",
          100: "#dbe8ff",
          200: "#bad4ff",
          300: "#88b5ff",
          400: "#5590ff",
          500: "#2f5bff",
          600: "#2044c9",
          700: "#1c3da8",
          800: "#1a357f",
          900: "#182e61"
        }
      }
    }
  },
  plugins: []
};

export default config;
