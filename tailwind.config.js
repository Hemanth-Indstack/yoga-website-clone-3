/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#ea4c2a",
        slab1: "#f3e6db",
        slab2: "#d9c6f3",
      },
      borderRadius: {
        blob: "48px",
      },
    },
  },
  plugins: [],
};
