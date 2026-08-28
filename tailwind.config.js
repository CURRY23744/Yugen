/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0a',
          soft: '#121212',
          light: '#1a1a1a',
        },
        cream: {
          DEFAULT: '#f5f0e8',
          dark: '#e8e0d3',
        },
        shu: {
          DEFAULT: '#c41e3a',
          bright: '#e63946',
        },
        gold: {
          DEFAULT: '#c9a961',
          bright: '#e0c378',
          soft: '#a08846',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        jp: ['Noto Serif JP', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
