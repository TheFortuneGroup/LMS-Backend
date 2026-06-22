/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1A73E8",
          hover: "#1558B0",
          dark: "#0D4185",
        },
        page: {
          bg: "#F4F7FB",
          card: "#FFFFFF",
        },
        text: {
          heading: "#121212",
          body: "#6B7280",
          sub: "#818181",
        },
        border: "#E2E8F0",
        badge: {
          text: "#F5F5F5",
          bg: "#121212",
        },
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
