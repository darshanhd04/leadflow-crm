/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f0f6ff',
          100: '#e0edff',
          200: '#c7dffff',
          300: '#9ec4ff',
          400: '#6c9eff',
          500: '#3b71fe',
          600: '#254ef5',
          700: '#1d3be3',
          800: '#1d32b8',
          900: '#1d2e90',
          950: '#121a58',
        },
      },
      boxShadow: {
        'glow': '0 0 20px -5px rgba(59, 113, 254, 0.35)',
        'glow-lg': '0 0 30px -5px rgba(59, 113, 254, 0.45)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
}