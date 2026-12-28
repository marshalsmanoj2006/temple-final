/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Modern Luminous Kerala Temple Palette (Zero cold black!) */
        porcelain: '#FFFDF9',      // Warm jasmine-ivory canvas
        stone: {
          DEFAULT: '#F9F1E4',      // Soft chandanam / sandalwood surface
          deep: '#F0E3CE',         // Deeper warm sandalwood
        },
        obsidian: {
          DEFAULT: '#5E121B',      // Deep royal temple kumkum-maroon (replaces black)
          soft: '#741823',         // Warm maroon surface
          muted: '#450C14',        // Deepest sacred maroon
        },
        crimson: {
          DEFAULT: '#A41E26',      // Vibrant sindooram red
          deep: '#7E141B',         // Rich vermilion-maroon hover
          glow: '#C9342D',         // Warm lamp-lit kumkum glow
        },
        champagne: {
          DEFAULT: '#D4A03C',      // Authentic temple brass gold
          light: '#F1CF7C',        // Warm oil-lamp gold highlight
          dark: '#9C6C19',         // Readable antique gold text on light
        },
        ink: {
          DEFAULT: '#311B1C',      // Warm deep temple brown-charcoal text
          secondary: '#5E4042',    // Warm muted maroon-grey body copy
          subtle: '#846667',       // Soft caption tone
        },
        hairline: '#EBDCCB',       // Warm sandstone-gold divider
        /* Aliases */
        ivory: '#FFFDF9',
        sandal: '#F9F1E4',
        kumkum: {
          DEFAULT: '#A41E26',
          deep: '#5E121B',
          light: '#C9342D',
        },
        gold: {
          DEFAULT: '#D4A03C',
          light: '#F1CF7C',
          dark: '#9C6C19',
        },
        charcoal: '#311B1C',
        muted: '#5E4042',
        border: '#EBDCCB',
      },
      fontFamily: {
        display: ['"Noto Serif Malayalam"', 'Georgia', 'serif'],
        sans: ['"Noto Sans Malayalam"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        malayalam: ['"Noto Sans Malayalam"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 16px -6px rgba(94, 18, 27, 0.08), 0 1px 3px rgba(94, 18, 27, 0.04)',
        elevated: '0 18px 42px -16px rgba(94, 18, 27, 0.16), 0 2px 10px -2px rgba(212, 160, 60, 0.08)',
        floating: '0 22px 54px -18px rgba(69, 12, 20, 0.28)',
        crimson: '0 12px 30px -10px rgba(164, 30, 38, 0.42)',
        champagne: '0 12px 30px -10px rgba(212, 160, 60, 0.45)',
        temple: '0 12px 32px -14px rgba(94, 18, 27, 0.14)',
        'temple-hover': '0 20px 46px -16px rgba(94, 18, 27, 0.22)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
