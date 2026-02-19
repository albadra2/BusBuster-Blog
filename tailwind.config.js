/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bus_blue: '#1A56DB',
        bus_dark: '#1E2A3A',
        bus_slate: '#334155',
        bus_light: '#F0F7FF',
        bus_amber: '#F59E0B',
        bus_teal: '#0D9488',
      },
      fontFamily: {
        oxanium: ['Oxanium', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
