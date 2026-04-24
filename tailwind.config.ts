import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Fit Check brand palette
        cream: '#F3EADE',
        'cream-warm': '#FBF6EE',
        'cream-deep': '#EADFCD',
        'cream-edge': '#EFE5D5',
        blush: '#E8C9C4',
        maroon: {
          DEFAULT: '#8B3A3A',
          deep: '#6B2A2F',
          light: '#A04646',
        },
        coffee: {
          DEFAULT: '#3D2817',
          light: '#5C4632',
        },
        // semantic aliases
        ink: '#3D2817',
        accent: '#8B3A3A',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'serif'],
        editorial: ['var(--font-instrument)', 'Instrument Serif', 'serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'DM Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['96px', { lineHeight: '0.88', letterSpacing: '-0.03em' }],
        'display-lg': ['60px', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
        'display-md': ['34px', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-sm': ['26px', { lineHeight: '1', letterSpacing: '-0.015em' }],
      },
      letterSpacing: {
        mono: '0.14em',
        'mono-wide': '0.18em',
      },
      borderRadius: {
        pill: '999px',
      },
    },
  },
  plugins: [],
};

export default config;
