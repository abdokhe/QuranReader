const colors = require("tailwindcss/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    colors: {
      primary: {
        dark: "#0000",
        // DEFAULT: colors.blue[500],
        DEFAULT: "#222222",
        light: "#FFFFFF",
      },
      secondary: {
        dark: "#0000",
        // DEFAULT: colors.blue[400],
        DEFAULT: "#333333",
        light: "#FFFFFF",
      },
      component: {
        dark: "#0000",
        // DEFAULT: "#4d8ef7",
        DEFAULT: "#444444",
        light: "#FFFFFF",
      },
      ...colors,
    },
    extend: {},
  },
  plugins: [],
};
