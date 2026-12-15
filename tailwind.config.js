/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        perla: '#F9F5ED',
        marfil: '#F1EADB',
        oro: '#C59B38',
        'oro-claro': '#E6C878',
        'oro-oscuro': '#8A6A1E',
        vino: '#5A1424',
        'vino-oscuro': '#3E0C18',
        esmeralda: '#1F5342',
        'esmeralda-oscuro': '#143A2E',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        vibes: ['"Great Vibes"', 'cursive'],
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
