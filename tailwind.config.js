/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        deepBlue: '#3A4C8C',
        softViolet: '#7A5DA9',
        warmOrange: '#E16C38',
        coralGold: '#F6B26B',
        offWhite: '#F9F9F9',
        smokeBlack: '#0F0F0F'
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Fraunces"', '"DM Serif Display"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 10px 30px rgba(225, 108, 56, 0.25)'
      }
    }
  },
  plugins: []
};
