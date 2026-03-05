/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F9FAFB',
        primary: '#FFC629',
        primaryHover: '#E5B225',
        secondary: '#202020',
        warning: '#F59E0B',
        danger: '#DC2626',
        textDark: '#000000',
        textLight: '#A1A1AA',
      },
    },
    fontFamily: {
      display: ['BumbleSans', 'sans-serif'],
      sans: ['BumbleSans', 'sans-serif'],
    },
  },
  plugins: [],
}
