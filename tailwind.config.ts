import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["SF Pro Display", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"]
      },
      colors: {
        primary: {
          50: "#effcf4",
          100: "#d8f6e3",
          200: "#b5ebcc",
          300: "#84ddb0",
          400: "#54ca92",
          500: "#34b075",
          600: "#248d5d",
          700: "#1f6f4d",
          800: "#1b5a41",
          900: "#184736"
        },
        complementary: {
          50: "#eef6fd",
          100: "#d8eafd",
          200: "#b8d9fb",
          300: "#8cc1f4",
          400: "#5ea4e8",
          500: "#2f6fa4",
          600: "#285f8b",
          700: "#234e72",
          800: "#1f415d",
          900: "#1a354b"
        },
        complementary2: {
          50: "#fff8ec",
          100: "#f8ebcb",
          200: "#f0da9f",
          300: "#e5c26d",
          400: "#d3a947",
          500: "#b5852c",
          600: "#9d6f24",
          700: "#82581f",
          800: "#69471d",
          900: "#543a1b"
        },
        darktone: {
          50: "#e9edf2",
          100: "#cfd8e3",
          200: "#a4b2c4",
          300: "#7e90a8",
          400: "#5f7189",
          500: "#495a70",
          600: "#37475b",
          700: "#273646",
          800: "#1a2634",
          900: "#111418"
        },
        lighttone: {
          50: "#ffffff",
          100: "#f9fbfa",
          200: "#f4f7f5",
          300: "#ecf1ee",
          400: "#e2e9e5",
          500: "#d3dbd6",
          600: "#b2bbb5",
          700: "#919c95",
          800: "#707a74",
          900: "#5d6661"
        },
        brand: {
          50: "#effcf4",
          100: "#d8f6e3",
          200: "#b5ebcc",
          300: "#84ddb0",
          400: "#54ca92",
          500: "#34b075",
          600: "#248d5d",
          700: "#1f6f4d",
          800: "#1b5a41",
          900: "#184736"
        },
        graphite: {
          950: "#090b0d",
          900: "#111418",
          800: "#1a1f24",
          700: "#2c343d",
          600: "#495463"
        }
      },
      boxShadow: {
        soft: "0 18px 42px -24px rgba(12, 18, 16, 0.35)",
        glass: "0 22px 45px -28px rgba(10, 14, 20, 0.42)"
      },
      backgroundImage: {
        "apple-grid": "linear-gradient(to right, rgba(31, 111, 77, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(31, 111, 77, 0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
