/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        cyan: {
          glow: '#00d4ff',
        },
        violet: {
          glow: '#8b5cf6',
        }
      }
    },
  },
  plugins: [],
}
