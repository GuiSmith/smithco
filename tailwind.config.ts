import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: "#fff1ef",
          100: "#ffe1dc",
          500: "#f05a4f",
          600: "#dc3f35",
          700: "#b92f28"
        },
        graphite: {
          900: "#141416",
          800: "#1d1f22",
          700: "#2a2d31"
        }
      },
      boxShadow: {
        soft: "0 24px 70px rgba(20, 20, 22, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
