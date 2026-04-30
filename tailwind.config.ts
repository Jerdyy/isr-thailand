import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAF8F4',
        'bg-warm': '#F2EDE3',
        ink: '#1A1A1A',
        'ink-soft': '#4A4744',
        line: '#D9D2C4',
        gold: '#B8985A',
        'gold-soft': '#C9B077',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-luxe': '0.4em',
        'wide-luxe': '0.25em',
      },
    },
  },
  plugins: [],
};

export default config;
