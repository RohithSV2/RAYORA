/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9922A',
          light: '#E8B84B',
          pale: '#F5DFA0',
          dark: '#A87820',
        },
      },
    },
  },
  plugins: [],
};
