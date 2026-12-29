/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* SACRED HERITAGE — MODERN EXPERIENCE Palette */
        maroon: {
          DEFAULT: '#520D1B', // Deep Temple Maroon
          dark: '#380711',    // Sanctum shadow maroon
          deep: '#450A16',
        },
        burgundy: {
          DEFAULT: '#721B2B', // Royal Burgundy
          light: '#8E2538',
        },
        gold: {
          DEFAULT: '#C8A45D', // Antique Gold
          light: '#E6CA8E',   // Illuminated gold shimmer
          pale: '#F4E6C5',    // Soft gold mist
          dark: '#8C6B2D',    // Accessible antique gold on ivory
        },
        ivory: {
          DEFAULT: '#FFF8E9', // Warm Ivory
          pure: '#FFFDF7',    // Soft sunlit ivory
          warm: '#F6ECD8',    // Aged parchment ivory
        },
        forest: {
          DEFAULT: '#173C32', // Deep Forest Green
          dark: '#0E2821',
          light: '#235547',
        },
        charcoal: {
          DEFAULT: '#191715', // Charcoal
          soft: '#35302B',
          muted: '#5D544C',
        },
        sandstone: {
          DEFAULT: '#D9C5A1', // Sandstone
          light: '#EAE0CC',
          dark: '#B59D74',
        },
        vermilion: {
          DEFAULT: '#C94B32', // Vermilion
          deep: '#A63721',
        },
      },
      fontFamily: {
        display: ['"Chilanka"', '"Bricolage Grotesque"', '"Anek Malayalam"', 'sans-serif'],
        serif: ['"Bricolage Grotesque"', '"Anek Malayalam"', 'sans-serif'],
        sans: ['"Anek Malayalam"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        anek: ['"Anek Malayalam"', '"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        chilanka: ['"Chilanka"', '"Bricolage Grotesque"', '"Anek Malayalam"', 'sans-serif'],
        manjari: ['"Chilanka"', '"Bricolage Grotesque"', '"Anek Malayalam"', 'sans-serif'],
        latin: ['"Bricolage Grotesque"', '"Anek Malayalam"', 'sans-serif'],
      },
      boxShadow: {
        sanctum: '0 24px 64px -20px rgba(82, 13, 27, 0.32)',
        editorial: '0 16px 40px -18px rgba(25, 23, 21, 0.14)',
        goldGlow: '0 0 42px -8px rgba(200, 164, 93, 0.42)',
        softCard: '0 6px 24px -10px rgba(82, 13, 27, 0.10)',
      },
      backgroundImage: {
        'temple-maroon': 'radial-gradient(65% 85% at 20% 15%, rgba(200, 164, 93, 0.16) 0%, rgba(82, 13, 27, 0) 65%), radial-gradient(60% 75% at 85% 85%, rgba(114, 27, 43, 0.65) 0%, rgba(56, 7, 17, 0.95) 100%), linear-gradient(155deg, #520D1B 0%, #380711 100%)',
        'temple-forest': 'radial-gradient(65% 80% at 15% 20%, rgba(200, 164, 93, 0.14) 0%, rgba(23, 60, 50, 0) 60%), linear-gradient(150deg, #173C32 0%, #0E2821 100%)',
        'gold-sheen': 'linear-gradient(110deg, #A9843E 0%, #E6CA8E 48%, #C8A45D 100%)',
      },
    },
  },
  plugins: [],
};
