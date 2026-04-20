/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Brand palette
        brand: {
          50:  '#fdf4ff',
          100: '#fae8ff',
          200: '#f3c6fe',
          300: '#e991fb',
          400: '#d855f0',
          500: '#be3cd6',
          600: '#a221b4',
          700: '#891c95',
          800: '#721979',
          900: '#5f1963',
        },
        // Dark surface scale
        surface: {
          950: '#0a0a0f',
          900: '#111118',
          800: '#1a1a27',
          700: '#242435',
          600: '#2e2e43',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
