import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: "1rem"
      },
      colors: {
        brand: {
          DEFAULT: "#0ea5e9",
          dark: "#0284c7"
        }
      }
    },
  },
  plugins: [],
};
export default config;
