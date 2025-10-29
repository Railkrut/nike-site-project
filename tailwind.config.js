/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        xxs: "376px",
      },
      colors: {
        "input-main": "#f7f7f7",
        "select-border": "#c1c1c1",
      },
      width: {
        13: "3.25rem",
        21.5: "5.375rem",
        45: "11.25rem",
        51.5: "12.875rem",
        99: "24.75rem",
        320: "80rem",
      },
      spacing: {
        13: "3.25rem",
        21.5: "5.375rem",
        45: "11.25rem",
        51.5: "12.875rem",
        99: "24.75rem",
        320: "80rem",
      },
      maxWidth: {
        320: "80rem",
      },
      margin: {
        320: "80rem",
      },
    },
  },
  plugins: [],
};
