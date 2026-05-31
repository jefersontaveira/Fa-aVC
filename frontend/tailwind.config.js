/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fundo: '#121212',
        neon: '#39FF14',
        dourado: '#FFD700',
      }
    },
  },
  plugins: [],
}