/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#04111c",
        ink: "#f2f6f8",
        foam: "#cfeef2",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter Tight"', '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(22px)" }, to: { opacity: "1", transform: "none" } },
        drift: { from: { transform: "scale(1.1)" }, to: { transform: "scale(1.02)" } },
      },
      animation: {
        rise: "rise 1.2s cubic-bezier(.22,1,.36,1) both",
        drift: "drift 16s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [],
};