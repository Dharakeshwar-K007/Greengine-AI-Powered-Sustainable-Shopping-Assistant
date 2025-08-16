
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2E7D32',
        accent: '#00C4A7',
        bg: '#F9FAF9',
        lightMint: '#E0F2F1',
        ecoYellow: '#FFC107',
        danger: '#EF5350'
      }
    },
  },
  plugins: [],
}
