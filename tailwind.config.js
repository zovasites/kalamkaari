/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        heritage: {
          green: '#064B24',
          'green-dark': '#043419',
          'green-light': '#0B6633',
          maroon: '#9B1724',
          'maroon-dark': '#6E0F19',
          'maroon-light': '#B82332',
          gold: '#D99A20',
          'gold-light': '#F0BC4F',
          'gold-pale': '#F7DF9E',
          'gold-dark': '#A87412',
          ivory: '#FFF9ED',
          'ivory-warm': '#F9EEDB',
          cream: '#FFFFFF',
          brown: '#59351E',
          'brown-light': '#7A4C2E',
          'brown-dark': '#3B2212',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        heritage: '0 20px 50px -20px rgba(89, 53, 30, 0.25)',
        gold: '0 12px 35px -10px rgba(217, 154, 32, 0.35)',
        'green-glow': '0 18px 45px -18px rgba(6, 75, 36, 0.45)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F0BC4F 0%, #D99A20 50%, #A87412 100%)',
        'green-gradient': 'linear-gradient(160deg, #064B24 0%, #043419 100%)',
        'maroon-gradient': 'linear-gradient(155deg, #7A121D 0%, #560B13 60%, #3E070D 100%)',
      },
      animation: {
        'slow-zoom': 'slowZoom 22s ease-in-out infinite alternate',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        shimmer: 'shimmer 3.2s linear infinite',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
