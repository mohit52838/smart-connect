/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a73e8",
        secondary: "#5f6368",
        background: "#ffffff",
        foreground: "#202124",
        border: "#dadce0",
      }
    },
  },
  plugins: [require("tailwindcss-animate")],
}