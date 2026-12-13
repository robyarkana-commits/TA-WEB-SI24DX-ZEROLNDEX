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
      colors: {
        primary: {
          DEFAULT: "#2E7D32",
          light: "#43A047",
          container: "#E8F5E9",
          fixed: "#A3F69C",
          "on-fixed": "#002204",
          "on-container": "#1B5E20",
        },
        "on-primary": "#FFFFFF",
        accent: {
          DEFAULT: "#F59E0B",
          container: "#FEF3C7",
          "on-container": "#92400E",
        },
        "on-accent": "#92400E",
        error: {
          DEFAULT: "#C62828",
          container: "#FDECEA",
          "on-container": "#93000A",
        },
        "on-error": "#FFFFFF",
        info: {
          container: "#ECEFF1",
          on: "#455A64",
        },
        background: "#F8FAF5",
        surface: {
          DEFAULT: "#FFFFFF",
          bright: "#F8FAF5",
          dim: "#D8DBD6",
          lowest: "#FFFFFF",
          low: "#F2F4EF",
          container: "#ECEFEA",
          high: "#E7E9E4",
          highest: "#E1E3DE",
          variant: "#E1E3DE",
        },
        outline: {
          DEFAULT: "#E0E5DA",
          variant: "#BFCABA",
        },
        "text-primary": "#1B1F1A",
        "text-secondary": "#5B645A",
        "text-disabled": "#9AA39A",
      },
      borderRadius: {
        card: "16px",
        button: "12px",
        input: "12px",
        chip: "9999px",
        sheet: "24px",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Poppins"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px rgba(0, 0, 0, 0.04)",
        card: "0 2px 12px rgba(0, 0, 0, 0.05)",
        sheet: "0 -8px 32px rgba(0, 0, 0, 0.15)",
        float: "0 8px 24px rgba(46, 125, 50, 0.25)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        belanjaharian: {
          primary: "#2E7D32",
          secondary: "#F59E0B",
          accent: "#43A047",
          neutral: "#1B1F1A",
          "base-100": "#FFFFFF",
          "base-200": "#F8FAF5",
          "base-300": "#ECEFEA",
          info: "#455A64",
          success: "#2E7D32",
          warning: "#F59E0B",
          error: "#C62828",
        },
      },
    ],
  },
};
