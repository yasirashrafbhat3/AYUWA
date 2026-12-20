export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ayuwa: {
          black: '#0D0D0D',
          charcoal: '#171717',
          gold: '#C9A45C',
          'gold-deep': '#8E6B29',
          'gold-soft': '#E6CFA0',
          ivory: '#F8F4EA',
          sand: '#EFE8D8',
          muted: '#6E685F',
        },
        kitchen: {
          forest: '#1D3B2A',
          'forest-light': '#2B533C',
          saffron: '#C86D2D',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
