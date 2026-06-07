/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand:              "#c04a31",
        "brand-light":      "#fff0eb",
        "brand-mid":        "#ffd4c4",
        gold:               "#e6a817",
        lavender:           "#9B7EC8",
        green:              "#3D9970",
        ink:                "#1a1c1c",
        muted:              "#434749",
        faint:              "#747879",
        divider:            "#c3c7c8",
        surface:            "#f9f9f9",
        "surface-low":      "#f3f3f4",
        "surface-container":"#eeeeee",
        "surface-high":     "#e8e8e8",
        "surface-white":    "#ffffff",
      },
      fontFamily: {
        display: ["Epilogue", "sans-serif"],
        body:    ["Plus Jakarta Sans", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
