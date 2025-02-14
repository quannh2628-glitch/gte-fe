/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts}',
    './node_modules/primeng/**/*.{js,ts,css,scss}', // Hỗ trợ PrimeNG
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Rubik', 'sans-serif'],
      },
      colors: {
        primary: {
          default: '#ffc239',
        },
      },
    },
  },
  plugins: [require('tailwindcss-primeui')],
};
