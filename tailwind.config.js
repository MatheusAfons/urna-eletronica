/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        urna: {
          bg: '#e8e8e8',
          panel: '#d0d0d0',
          display: '#1a1a2e',
          accent: '#003399',
          text: '#1a1a1a',
          border: '#999',
        }
      }
    },
  },
  plugins: [],
}