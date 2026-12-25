/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1128',
          950: '#060B18',
          900: '#0A1128',
          800: '#0F1A33',
          700: '#16233F',
          600: '#1E2E4D',
        },
        ivory: '#F9F8F3',
        champagne: {
          DEFAULT: '#C9A96A',
          deep: '#8B6F3F',
          light: '#E6D7B4',
        },
        ink: '#1A1A1B',
        mist: '#EDF1F6',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.22em',
      },
      maxWidth: {
        shell: '1240px',
      },
      transitionTimingFunction: {
        horizon: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'hero-settle': {
          '0%': { transform: 'scale(1.06)' },
          '100%': { transform: 'scale(1)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'hero-settle': 'hero-settle 2.4s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'fade-in': 'fade-in 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
