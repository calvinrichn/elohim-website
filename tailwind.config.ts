import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/admin.ts',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#17202A',
          light: '#293846',
          dark: '#101923',
        },
        accent: {
          blue: '#F05A28',
          gold: '#FF9A76',
        },
        background: '#FFFFFF',
        surface: '#F8FAFC',
      },
      fontFamily: {
        sans: ['var(--font-hanken)', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },
    },
  },
  plugins: [],
}
export default config
