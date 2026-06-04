/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
        },
        "on-accent": "var(--text-on-accent)",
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
      backgroundColor: {
        primary: "var(--bg-primary)",
        surface: "var(--bg-surface)",
        "surface-solid": "var(--bg-surface-solid)",
        input: "var(--bg-input)",
        "input-hover": "var(--bg-input-hover)",
        "input-focus": "var(--bg-input-focus)",
      },
      textColor: {
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        label: "var(--text-label)",
      },
      borderColor: {
        default: "var(--border-default)",
        hover: "var(--border-hover)",
      },
    },
  },
  plugins: [],
};
