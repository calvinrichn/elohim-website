import localFont from 'next/font/local'

// Self-hosted, so neither the build nor the visitor's browser depends on Google Fonts.
export const hanken = localFont({
  src: '../fonts/hanken-grotesk-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-hanken',
})
