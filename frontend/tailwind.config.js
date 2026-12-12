/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./public/index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0a1628',
          900: '#0a1628',
          800: '#12233d',
          700: '#1c3358',
        },
        accent: {
          DEFAULT: '#c8102e',
          dark: '#a30d26',
          soft: '#fdeef0',
        },
        paper: '#f7f5f1',
      },
    },
  },
  plugins: [],
};


