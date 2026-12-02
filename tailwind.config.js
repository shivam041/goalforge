/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        // Iron / blued-steel grounds
        iron: {
          950: '#07090d',
          900: '#0a0d13',
          850: '#0e1219',
          800: '#141a24',
          700: '#1c2432',
          600: '#28344a',
          500: '#3a4a66',
        },
        // Oxy-torch blue — the brand accent
        torch: {
          100: '#dbe8ff',
          200: '#b8d0ff',
          300: '#8fb8ff',
          400: '#6ea8ff',
          500: '#4f8ef7',
          600: '#3670d9',
          700: '#2a58ab',
        },
        // Heat spectrum (functional — encodes progress/temperature)
        heat: {
          straw: '#e8c56a',
          amber: '#ffb65c',
          ember: '#ff7a29',
          whitehot: '#ffe9c4',
        },
        // Temper states
        quench: '#4c7dd9',
        scale: '#8b7bd8',
        ink: '#e8eaf0',
        smoke: '#8b94a7',
        ash: '#5b6474',
      },
      fontFamily: {
        display: ['Changa', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Martian Mono"', 'monospace'],
      },
      animation: {
        'ember-drift': 'emberDrift 6s ease-in infinite',
        'heat-pulse': 'heatPulse 3.2s ease-in-out infinite',
        'spark-fly': 'sparkFly 0.7s cubic-bezier(0.15, 0.6, 0.4, 1) forwards',
        'stamp-in': 'stampIn 0.5s cubic-bezier(0.2, 1.4, 0.3, 1) both',
        'quench-flash': 'quenchFlash 0.9s ease-out forwards',
        'strike': 'strike 0.3s cubic-bezier(0.3, 1.6, 0.5, 1)',
        'molten-flow': 'moltenFlow 4s ease-in-out infinite',
        'flicker': 'flicker 4s linear infinite',
      },
      keyframes: {
        emberDrift: {
          '0%': { transform: 'translateY(0) translateX(0) scale(1)', opacity: '0' },
          '8%': { opacity: '1' },
          '100%': { transform: 'translateY(-180px) translateX(var(--ember-x, 20px)) scale(0.2)', opacity: '0' },
        },
        heatPulse: {
          '0%, 100%': { opacity: '0.75', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        sparkFly: {
          '0%': { transform: 'translate(0,0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--sx,0), var(--sy,-40px)) scale(0.1)', opacity: '0' },
        },
        stampIn: {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.97)', filter: 'blur(8px) brightness(2.2) saturate(0.4)' },
          '60%': { opacity: '1', filter: 'blur(1px) brightness(1.4)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)', filter: 'blur(0) brightness(1)' },
        },
        quenchFlash: {
          '0%': { filter: 'brightness(3) saturate(0.2)' },
          '40%': { filter: 'brightness(1.8) saturate(0.5)' },
          '100%': { filter: 'brightness(1) saturate(1)' },
        },
        strike: {
          '0%': { transform: 'translateY(-4px)' },
          '55%': { transform: 'translateY(2px)' },
          '100%': { transform: 'translateY(0)' },
        },
        moltenFlow: {
          '0%, 100%': { transform: 'translateX(-8%) scaleX(1.05)' },
          '50%': { transform: 'translateX(8%) scaleX(0.95)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '92%': { opacity: '1' },
          '93%': { opacity: '0.6' },
          '94%': { opacity: '1' },
          '97%': { opacity: '0.8' },
          '98%': { opacity: '1' },
        },
      },
      boxShadow: {
        'torch': '0 0 18px rgba(110, 168, 255, 0.35), 0 0 42px rgba(110, 168, 255, 0.12)',
        'heat': '0 0 18px rgba(255, 122, 41, 0.4), 0 0 48px rgba(255, 122, 41, 0.15)',
        'stamp': 'inset 0 1px 0 rgba(232, 234, 240, 0.06), 0 1px 2px rgba(0, 0, 0, 0.6)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
