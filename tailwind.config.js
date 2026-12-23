/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        belanjaharian: {
          primary: "#1B5E20",
          "primary-content": "#FFFFFF",
          secondary: "#D97706",
          "secondary-content": "#FFFFFF",
          accent: "#2E7D32",
          "accent-content": "#FFFFFF",
          neutral: "#181B17",
          "neutral-content": "#F4F5F2",
          "base-100": "#FFFFFF",
          "base-200": "#F4F5F2",
          "base-300": "#E5E7E1",
          "base-content": "#181B17",
          info: "#334155",
          "info-content": "#FFFFFF",
          success: "#15803D",
          "success-content": "#FFFFFF",
          warning: "#D97706",
          "warning-content": "#FFFFFF",
          error: "#B91C1C",
          "error-content": "#FFFFFF",
          "--rounded-box": "0.75rem",
          "--rounded-btn": "0.625rem",
          "--rounded-badge": "0.5rem",
          "--tab-radius": "0.5rem",
        },
      },
    ],
  },
};
