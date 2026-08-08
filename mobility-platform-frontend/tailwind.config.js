/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAFA",
        surface: "#FFFFFF",
        ink: {
          900: "#14161A",
          600: "#4B4F58",
          300: "#9CA0AA",
        },
        line: {
          200: "#E6E7EB",
        },
        signal: {
          600: "#2F5DE3",
          100: "#E8EDFC",
        },
        safety: {
          600: "#E23F3F",
        },
        confirm: {
          600: "#1FAA6D",
        },
        warn: {
          600: "#C9861A",
        },
      },
      fontFamily: {
        display: ["Cabinet Grotesk", "General Sans", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,22,26,0.04), 0 4px 12px rgba(20,22,26,0.06)",
      },
    },
  },
  plugins: [],
}
