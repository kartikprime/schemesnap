/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "Segoe UI", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        snap: {
          dark: "#0a0f1a",
          card: "#111827",
          accent: "#3b82f6",
          accent2: "#1d4ed8",
        },
      },
    },
  },
  plugins: [],
};
