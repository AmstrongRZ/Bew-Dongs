/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#afcea9",
          dark: "#002720",
          accent: "#fbbf24",
        },
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "17.441px",
        thumb: "8.721px",
      },
      boxShadow: {
        card: "0px 3.507px 4.121px 0px rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};
