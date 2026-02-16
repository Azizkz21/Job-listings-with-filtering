/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "hsl(180, 29%, 50%)",
        grey100: "hsl(180, 52%, 96%)",
        grey200: "hsl(180, 31%, 95%)",
        grey800: "hsl(180, 8%, 52%)",
        grey900: "hsl(180, 14%, 20%)",
      },
      boxShadow: {
        card: "rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px",
      },
      inset: {
        minus25: "-25px",
      },
      spacing: {
        minus32: "-32px",
      },
    },
  },
  plugins: [],
};
