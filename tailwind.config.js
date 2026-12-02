/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        // Iron / blued-steel grounds
        iron: {
          50: '#faf9f5',
          100: '#f4f2ec',
          200: '#e9e6dc',
          300: '#d6d2c4',
          400: '#b2ad9d',
          500: '#8d8776',
          600: '#6c665a',
          700: '#524d43',
          800: '#38342c',
          850: '#2a261f',
          900: '#1d1a15',
          950: '#15120d',
        },
        // Oxy-torch blue — the brand accent
        torch: {
          100: '#dce9fc',
          200: '#b6d2f8',
          300: '#86b5f2',
          400: '#5596ec',
          500: '#3a7de3',
          600: '#2f68c0',
          700: '#27559b',
        },
        // Heat spectrum (functional — encodes progress/temperature)
        heat: {
          straw: '#d3ac4e',
          amber: '#f0973d',
          ember: '#f06423',
          whitehot: '#ffedd6',
        },
        // Temper states
        quench: '#3d6cc4',
        scale: '#7b6bc9',
        ink: '#16130c',
        smoke: '#5f594c',
        ash: '#9b9482',
        paper: '#f4f2ec',
      },
      fontFamily: {
        display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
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
