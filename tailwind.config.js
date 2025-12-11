/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          dashboard: {
            bg: '#0f1219', // Fondo principal oscuro
            card: '#1a1d2d', // Fondo de tarjetas
          }
        }
      },
    },
    plugins: [],
  }
  