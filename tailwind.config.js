/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#D81E2C",
          50: "#FDF2F3",
          100: "#FBE1E3",
          200: "#F6C2C7",
          300: "#EF9199",
          400: "#E65A66",
          500: "#D81E2C",
          600: "#BE1825",
          700: "#9E141F",
          800: "#82151E",
          900: "#6D161E",
        },
        ink: {
          DEFAULT: "#1A1614",
          soft: "#3A3531",
          muted: "#6B645E",
        },
        cream: "#FBF8F4",
        sand: "#F3ECE3",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(26, 22, 20, 0.18)",
      },
    },
  },
  plugins: [],
};
