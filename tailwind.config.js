/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "Noto Sans", "sans-serif"],
      },
      colors: {
        brand: {
          primary: {
            DEFAULT: "#2563EB", // blue-600
            light: "#3B82F6", // blue-500
            dark: "#1D4ED8", // blue-700
          },
          secondary: {
            DEFAULT: "#4F46E5", // indigo-600
            light: "#6366F1", // indigo-500
            dark: "#4338CA", // indigo-700
          },
          accent: {
            DEFAULT: "#16A34A", // green-600
            light: "#22C55E", // green-500
            dark: "#15803D", // green-700
          },
          warn: {
            DEFAULT: "#F59E0B", // amber-500
            light: "#FBBF24",
            dark: "#D97706",
          },
        },
      },
      boxShadow: {
        card: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
      },
      borderRadius: {
        xl: "1rem",
        '2xl': "1.25rem",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "2.5rem",
          '2xl': "3rem",
        },
      },
    },
  },
  plugins: [],
};
