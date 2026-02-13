/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f5ff',
          purple: '#a855f7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        // 8px grid system
        'grid': '8px',
      },
      borderRadius: {
        'card': '1.5rem', // rounded-3xl
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'glow-cyan': '0 0 20px rgba(0, 245, 255, 0.5)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.5)',
        'glow-neon': '0 0 30px rgba(0, 245, 255, 0.6), 0 0 60px rgba(168, 85, 247, 0.4)',
      },
      backdropBlur: {
        'glass': '16px',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [],
}
