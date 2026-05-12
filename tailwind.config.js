/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#141f14',
        'bg-card': '#1e2d1e',
        'bg-card2': '#1a261a',
        'green-brand': '#4a7c4a',
        'green-light': '#6aad6a',
        'green-accent': '#8bc34a',
        'text-primary': '#e8f0e8',
        'text-secondary': '#a0b8a0',
        'text-muted': '#6a846a',
        'border-card': '#2a3d2a',
        gold: '#c9a84c',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '16px',
        'card-lg': '24px',
      },
    },
  },
  plugins: [],
}
