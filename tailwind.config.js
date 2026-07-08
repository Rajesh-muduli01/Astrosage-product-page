/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cosmic dark palette
        cosmos: {
          950: '#04020d',
          900: '#080618',
          850: '#0c0921',
          800: '#100d2a',
          750: '#150f35',
          700: '#1a1240',
        },
        navy: {
          950: '#020814',
          900: '#05101f',
          800: '#091828',
          700: '#0e2340',
          600: '#132d52',
        },
        violet: {
          950: '#0d0618',
          900: '#160b2e',
          800: '#1f1044',
          700: '#2a155a',
          600: '#361b70',
        },
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#f4c842',
          400: '#e8b230',
          500: '#c8941a',
          600: '#a67714',
          glow: '#e8c55a',
          soft: '#d4a843',
          dim:  '#8a6420',
        },
        stellar: {
          white: '#f0eaf8',
          silver: '#c4bcd8',
          mist:   '#8a7fa8',
        },
      },
      fontFamily: {
        serif:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:   ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
        symbol: ['"Noto Sans Symbols"', 'sans-serif'],
      },
      backgroundImage: {
        'nebula': 'radial-gradient(ellipse 120% 80% at 70% 10%, #1a0a3a 0%, #080618 45%, #020814 100%)',
        'nebula-alt': 'radial-gradient(ellipse 100% 70% at 20% 60%, #0d0a2e 0%, #080618 50%, #020814 100%)',
        'gold-glow': 'radial-gradient(circle, rgba(232,197,90,0.15) 0%, transparent 70%)',
        'card-glass': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'card-glass-hover': 'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.04) 100%)',
      },
      boxShadow: {
        'gold': '0 0 20px rgba(232,197,90,0.25), 0 0 60px rgba(232,197,90,0.08)',
        'gold-sm': '0 0 8px rgba(232,197,90,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)',
        'glass-lg': '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07)',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.6), 0 0 20px rgba(232,197,90,0.1)',
      },
      animation: {
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'twinkle-slow': 'twinkle 6s ease-in-out infinite',
        'drift': 'drift 120s linear infinite',
        'drift-reverse': 'drift 90s linear infinite reverse',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        twinkle: {
          '0%,100%': { opacity: '0.2', transform: 'scale(1)' },
          '50%':     { opacity: '1',   transform: 'scale(1.4)' },
        },
        drift: {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 8px rgba(232,197,90,0.3)' },
          '50%':     { boxShadow: '0 0 20px rgba(232,197,90,0.7)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
      },
    },
  },
  plugins: [],
}
