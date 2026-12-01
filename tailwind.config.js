/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        voomet: {
          bg: "#ffffff",
          linen: "#eae5dc",
          espresso: "#1c1714",
          dark: "#14110f",
          border: "#e5ded4",
          darkborder: "rgba(255, 255, 255, 0.15)",
          muted: "#737373",
          lightmuted: "#a89f95",
        },
      },
      fontFamily: {
        bodoni: ["var(--font-bodoni)", "Bodoni Moda", "Georgia", "serif"],
        pinyon: ["var(--font-pinyon)", "Pinyon Script", "cursive"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      letterSpacing: {
        widestx: "0.22em",
        mega: "0.3em",
      },
    },
  },
  plugins: [],
};
