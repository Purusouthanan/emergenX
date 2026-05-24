/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sos-red': '#e63946',
        'sos-red-dark': '#c1121f',
        'sos-green': '#2dc653',
        'sos-yellow': '#ffd60a',
        'sos-bg': '#0a0e17',
        'sos-surface': '#111827',
        'sos-card': '#161d2e',
        'sos-border': '#1e2d45',
        'sos-text': '#e2e8f0',
        'sos-muted': '#64748b',
        'sos-accent': '#38bdf8',
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-red': 'pulseRed 1.5s ease-in-out infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(230, 57, 70, 0.7)' },
          '50%': { boxShadow: '0 0 0 20px rgba(230, 57, 70, 0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
