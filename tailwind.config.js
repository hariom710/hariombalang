/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      // Existing names preserved (now backed by CSS custom properties in index.css).
      // Values are unchanged; visual appearance and animations are preserved.
      colors: {
        primary: "var(--color-bg-page)",
        secondary: "var(--color-text-secondary)",
        tertiary: "var(--color-bg-elevated)",
        "black-100": "var(--color-bg-interactive)",
        "black-200": "var(--color-bg-overlay)",
        "white-100": "var(--color-text-primary)",
        // Semantic aliases for later phases (Phase 10C+); additive only.
        "surface-primary": "var(--color-surface-primary)",
        "surface-secondary": "var(--color-surface-secondary)",
        "surface-elevated": "var(--color-surface-elevated)",
        "surface-input": "var(--color-surface-input)",
        "surface-nav": "var(--color-surface-nav)",
        "surface-hover": "var(--color-surface-hover)",
        "surface-selected": "var(--color-surface-selected)",
        "text-muted": "var(--color-text-muted)",
        "text-accent": "var(--color-text-accent)",
        "text-link": "var(--color-text-link)",
        "text-inverse": "var(--color-text-inverse)",
        "text-disabled": "var(--color-text-disabled)",
        "border-subtle": "var(--color-border-subtle)",
        "border-standard": "var(--color-border-standard)",
        "border-strong": "var(--color-border-strong)",
        "border-interactive": "var(--color-border-interactive)",
        "border-focus": "var(--color-border-focus)",
        "action-primary": "var(--color-action-primary)",
        "action-primary-hover": "var(--color-action-primary-hover)",
        "action-primary-active": "var(--color-action-primary-active)",
        "action-secondary": "var(--color-action-secondary)",
        "action-disabled": "var(--color-action-disabled)",
        "feedback-success": "var(--color-feedback-success)",
        "feedback-warning": "var(--color-feedback-warning)",
        "feedback-error": "var(--color-feedback-error)",
        "feedback-info": "var(--color-feedback-info)",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
      },
      screens: {
        xs: "450px",
        // Minimum width for brand (~291px) + desktop nav (~384px) + horizontal padding.
        nav: "820px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
      },
    },
  },
  plugins: [],
};
