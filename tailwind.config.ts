import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#F37920',
          dark: '#D96A1A',
          light: '#FFAD6B',
          muted: '#FEF3E8',
        },
        dark: {
          DEFAULT: '#0F0F0F',
          secondary: '#1A1A1A',
        },
        cream: {
          DEFAULT: '#FEFBF6',
        },
        text: {
          DEFAULT: '#1F2937',
          secondary: '#4B5563',
          muted: '#6B7280',
        },
        background: {
          DEFAULT: '#FEFBF6',
          card: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 40px -8px rgba(0, 0, 0, 0.15)',
        'button': '0 4px 14px -2px rgba(243, 121, 32, 0.3)',
      },
      animation: {
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
