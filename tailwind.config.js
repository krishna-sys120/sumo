/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pink: '#FFD6E7',
        lavender: '#DCD6FF',
        cream: '#FFF8F0',
        peach: '#FFC9B5',
        plum: '#49364F',
        blush: '#FFB3CE',
        orchid: '#C9A7EB',
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surfaceSoft: 'rgb(var(--surface-soft) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'Nunito', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'Segoe Script', 'cursive'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
        '6xl': '3.5rem',
      },
      boxShadow: {
        soft: '0 18px 50px -18px rgba(73, 54, 79, 0.28)',
        lift: '0 28px 70px -24px rgba(73, 54, 79, 0.38)',
        innerSoft: 'inset 0 1px 0 rgba(255,255,255,0.7)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(10px,-18px,0) rotate(6deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.12)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(8deg)' },
          '50%': { transform: 'rotate(-16deg)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '95.5%': { transform: 'scaleY(0.08)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.07)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        drift: 'drift 9s ease-in-out infinite',
        twinkle: 'twinkle 4s ease-in-out infinite',
        wave: 'wave 2.4s ease-in-out infinite',
        blink: 'blink 6.5s ease-in-out infinite',
        breathe: 'breathe 6s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite',
        wiggle: 'wiggle 3.5s ease-in-out infinite',
        rise: 'rise 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}
