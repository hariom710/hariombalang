/** @type {import('tailwindcss').Config} */

/* eslint-env node */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "var(--color-bg)",
        secondary: "#aaa6c3",
        tertiary: "var(--color-surface-elevated)",
        surface: "var(--color-surface)",
        "surface-elevated": "var(--color-surface-elevated)",
        "black-100": "var(--color-surface-card)",
        "black-200": "#090325",
        "white-100": "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        accent: "var(--color-accent)",
        "accent-hover": "var(--color-accent-hover)",
        focus: "var(--color-focus)",
        success: "var(--color-success)",
        danger: "var(--color-error)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
        surface: "var(--shadow-card)",
      },
      borderRadius: {
        card: "var(--radius-card)",
        control: "var(--radius-control)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.webp')",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
      },
    },
  },
  plugins: [],
};
