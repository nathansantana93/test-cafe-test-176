import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8dcc8',
          300: '#d4bc9a',
          400: '#c19a6b',
          500: '#a67c52',
          600: '#8b6440',
          700: '#6f4e37',
          800: '#5c4033',
          900: '#4a342c',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfbf7',
          200: '#faf6ee',
          300: '#f5ede0',
          400: '#ede0cc',
          500: '#e3d0b3',
          600: '#d4ba95',
          700: '#c19f70',
          800: '#a38557',
          900: '#856b46',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
