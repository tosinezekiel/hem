/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deep: '#0F0906',
        surface: '#1A1410',
        'surface-light': '#251E18',
        tangerine: {
          DEFAULT: '#FF6B2C',
          light: '#FF8F5C',
          dark: '#CC5623',
        },
        gold: {
          DEFAULT: '#D4A843',
          light: '#E4C06A',
          dark: '#A8862F',
        },
        emerald: {
          DEFAULT: '#1B7A64',
          light: '#28A68A',
          dark: '#0E5545',
        },
        ivory: '#FDF6EC',
        muted: '#9C8E7E',
        'muted-dark': '#5C5249',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Albert Sans"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float-slow': 'floatSlow 18s ease-in-out infinite',
        'float-medium': 'floatMedium 12s ease-in-out infinite',
        'float-fast': 'floatFast 8s ease-in-out infinite',
        'drift-left': 'driftLeft 22s linear infinite',
        'drift-right': 'driftRight 20s linear infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'slide-left': 'slideLeft 0.8s ease-out forwards',
        'slide-right': 'slideRight 0.8s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-30px) rotate(5deg)' },
          '66%': { transform: 'translateY(15px) rotate(-3deg)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg) scale(1)' },
          '50%': { transform: 'translateY(-20px) rotate(-8deg) scale(1.05)' },
        },
        floatFast: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-15px) translateX(10px)' },
          '75%': { transform: 'translateY(10px) translateX(-5px)' },
        },
        driftLeft: {
          '0%': { transform: 'translateX(100vw) translateY(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.6' },
          '100%': { transform: 'translateX(-100px) translateY(80px) rotate(-45deg)', opacity: '0' },
        },
        driftRight: {
          '0%': { transform: 'translateX(-100px) translateY(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.5' },
          '90%': { opacity: '0.5' },
          '100%': { transform: 'translateX(100vw) translateY(60px) rotate(30deg)', opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
