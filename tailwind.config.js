/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#edf7ff",
          100: "#d6ecff",
          200: "#add8ff",
          300: "#7fc3ff",
          400: "#4ea9ff",
          500: "#2d8dff",
          600: "#1f6fd6",
          700: "#1d5aae",
          800: "#1d4d8c",
          900: "#1e4274",
        },
      },
    },
  },
  plugins: [],
};
