import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  safelist: [
    // Dynamic CJS color classes that might be purged
    'bg-cjs-vert', 'bg-cjs-vert-light',
    'bg-cjs-jaune', 'bg-cjs-jaune-light',
    'bg-cjs-rouge', 'bg-cjs-rouge-light',
    'text-cjs-vert', 'text-cjs-jaune', 'text-cjs-rouge',
    'border-cjs-vert', 'border-cjs-rouge',
    'ring-cjs-vert',
    // Status badge classes
    'bg-green-100', 'text-green-700', 'text-green-800',
    'bg-red-100', 'text-red-700', 'text-red-800',
    'bg-yellow-100', 'text-yellow-700',
    'bg-blue-100', 'text-blue-700',
  ],
  theme: {
    extend: {
      colors: {
        cjs: {
          vert: {
            DEFAULT: '#00853F',
            light: '#e8f5ee',
            dark: '#006830',
          },
          jaune: {
            DEFAULT: '#FDEF42',
            light: '#fefce8',
            dark: '#e6d800',
          },
          rouge: {
            DEFAULT: '#E31B23',
            light: '#fef2f2',
            dark: '#b8151c',
          },
        },
        primary:   '#00853F',
        secondary: '#FDEF42',
        danger:    '#E31B23',
        navy:      '#1a2332',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-in-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in':   'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        slideDown: {
          '0%':   { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        scaleIn: {
          '0%':   { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1)',
        'card-hover': '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)',
      },
    },
  },
  plugins: [],
} satisfies Config
