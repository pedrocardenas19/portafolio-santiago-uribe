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
        gothic: {
          darkest: '#0a0a0a',
          darker: '#141414',
          dark: '#1a1a1a',
          mid: '#2a2a2a',
          accent: '#8b7355',
          accentDark: '#6b5644',
          text: '#e8e6e3',
          textMuted: '#9a9a9a',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Garamond', 'Times New Roman', 'serif'],
        sans: ['Inter', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
