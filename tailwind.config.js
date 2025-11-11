/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: "#6B3EFF",
          secondary: "#007BFF",
          background: "#F9FAFB",
          "text-dark": "#121212",
          "text-light": "#64748B",
        },
        backgroundImage: {
          "gradient-brand": "linear-gradient(90deg, #6B3EFF 0%, #007BFF 100%)",
        },
        fontFamily: {
          sans: ["Instrument Sans", "system-ui", "sans-serif"],
        },
        boxShadow: {
          card: "0 4px 12px rgba(0, 0, 0, 0.05)",
        },
        borderRadius: {
          xl: "1rem",
        },
      },
    },
    plugins: [],
  };
  