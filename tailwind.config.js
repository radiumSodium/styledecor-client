import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        styledecor: {
          primary: "#6D28D9",
          "primary-content": "#ffffff",
          secondary: "#0EA5E9",
          "secondary-content": "#ffffff",
          accent: "#22C55E",
          "accent-content": "#0b1220",
          neutral: "#111827",
          "neutral-content": "#ffffff",
          "base-100": "#ffffff",
          "base-200": "#F6F7FB",
          "base-300": "#E7E9F1",
          "base-content": "#0b1220",
        },
      },

      "light",
      "dark",
    ],
  },
};
