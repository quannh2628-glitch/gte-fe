/** @type {import('tailwindcss').Config} */
import PrimeUI from 'tailwindcss-primeui';

module.exports = {
  content: [
    './src/**/*.{html,ts}',
    './node_modules/primeng/**/*.{js,ts,css,scss}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Rubik', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#ffc239',
        },
      },
    },
  },
  plugins: [PrimeUI],
};
