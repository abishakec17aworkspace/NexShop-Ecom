/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        script: ['"Dancing Script"', "cursive"],
        display: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"],
      },
      colors: {
        ink: {
          950: "#07020f",
          900: "#0c0518",
          800: "#140a24",
          700: "#1c0f32",
        },
        accent: {
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
        gold: {
          300: "#fcd34d",
          400: "#f7b955",
          500: "#f59e0b",
        },
      },
      backgroundImage: {
        "nex-radial":
          "radial-gradient(circle at 20% 0%, rgba(124,58,237,0.35), transparent 45%), radial-gradient(circle at 100% 20%, rgba(190,24,93,0.25), transparent 40%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(139,92,246,0.5)",
      },
    },
  },
  plugins: [],
};
