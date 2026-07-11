/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: '#7A1F2B',
        charcoal: '#1C1A17',
        gold: '#C9A24B',
        cream: '#FBF7F0',
        stone: {
          100: '#F4EBDD',
          600: '#6B655F',
          700: '#5A544F',
          800: '#2E2A26',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
