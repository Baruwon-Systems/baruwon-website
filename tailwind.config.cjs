/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: "#17211f",
          muted: "#5c6763",
          paper: "#f7f8f4",
          surface: "#ffffff",
          line: "#dfe5df",
          teal: "#13746a",
          blue: "#364fc7",
          amber: "#a16207",
          soft: "#eef3ef",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        panel: "0 18px 60px rgba(23, 33, 31, 0.08)",
      },
    },
  },
  plugins: [],
};
