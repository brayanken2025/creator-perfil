/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fff1f0',
          100: '#ffe4e1',
          200: '#ffc9c0',
          300: '#ffa391',
          400: '#ff7e5f',
          500: '#ff5533',
          600: '#ff2700',
          700: '#cc1f00',
          800: '#a31a00',
          900: '#841800',
        },
        secondary: {
          50: '#fff8f0',
          100: '#fff1e0',
          200: '#fee0c0',
          300: '#fec791',
          400: '#feb47b',
          500: '#fd9c51',
          600: '#fc7a21',
          700: '#e05e07',
          800: '#b84c06',
          900: '#953f09',
        },
      },
      boxShadow: {
        profile: '0 4px 14px 0 rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};