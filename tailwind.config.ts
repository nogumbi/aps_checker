import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Celadon (Primary green tones)
        primary: {
          50: '#f0f9f4',
          100: '#dcf2e3',
          200: '#bce5cb',
          300: '#8dd4a8',
          400: '#57bb7e',
          500: '#34a15e',
          600: '#26824a',
          700: '#20683d',
          800: '#1d5333',
          900: '#19442b',
        },
        // Alice Blue (Light tones)
        light: {
          50: '#f0f8ff',
          100: '#e0f0fe',
          200: '#bae1fd',
          300: '#7cc8fc',
          400: '#36acf8',
          500: '#0c91e9',
          600: '#0073c7',
          700: '#015ca1',
          800: '#064e85',
          900: '#0b426e',
        },
        // Powder Blue (Secondary tones)
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // Beaver (Dark brown tones)
        dark: {
          50: '#faf9f7',
          100: '#f2f0ec',
          200: '#e6e1d8',
          300: '#d4ccbc',
          400: '#bfb29c',
          500: '#a89680',
          600: '#8b7a68',
          700: '#726356',
          800: '#5f5349',
          900: '#52473f',
        },
      },
      animation: {
        "fade-out": "1s fadeOut 3s ease-out forwards",
      },
      keyframes: {
        fadeOut: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
