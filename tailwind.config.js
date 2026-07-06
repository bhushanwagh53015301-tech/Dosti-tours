/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F4C75',
          50:  '#E8F1F8',
          100: '#C5D9ED',
          200: '#8AB3D9',
          300: '#4F8DC5',
          400: '#2370A8',
          500: '#0F4C75',
          600: '#0C3D5E',
          700: '#092D47',
          800: '#061E30',
          900: '#030F18',
        },
        accent: {
          DEFAULT: '#FF6B35',
          light: '#FF8C5A',
          dark:  '#E5501A',
        },
        gold: {
          DEFAULT: '#F5A623',
          light: '#F7BC55',
          dark:  '#D4880A',
        },
        cream: {
          DEFAULT: '#FFF8F0',
          dark:    '#FDEFD9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-overlay': 'linear-gradient(to bottom, rgba(15,76,117,0.45) 0%, rgba(15,76,117,0.15) 50%, rgba(15,76,117,0.75) 100%)',
      },
      animation: {
        'fade-up':     'fadeUp 0.6s ease-out forwards',
        'fade-in':     'fadeIn 0.4s ease-out forwards',
        'float':       'float 3s ease-in-out infinite',
        'bounce-slow': 'bounceSlow 2s ease-in-out infinite',
        'pulse-slow':  'pulse 3s ease-in-out infinite',
        'spin-slow':   'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        bounceSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'card':       '0 4px 20px rgba(15,76,117,0.10)',
        'card-hover': '0 16px 48px rgba(15,76,117,0.22)',
        'glass':      '0 8px 32px rgba(15,76,117,0.18)',
        'glow':       '0 0 40px rgba(255,107,53,0.35)',
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
};
