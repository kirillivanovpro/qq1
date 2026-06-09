/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'qq-purple': '#A020F0',
        'qq-pink': '#FF6EC7',
        'qq-blue': '#0D1B2A',
        'qq-gold': '#FFB800',
        'qq-teal': '#00F5D4',
        'qq-dark': '#080E1A',
        'qq-card': '#0F1729',
        'qq-border': '#1A2744',
        'qq-text': '#E2E8F0',
        'qq-muted': '#64748B',
      },
      fontFamily: {
        display: ['Exo2'],
        body: ['Inter'],
        mono: ['SpaceMono'],
      },
    },
  },
  plugins: [],
}