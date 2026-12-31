import type { Metadata } from 'next'
import { hanken } from '@/app/fonts'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Administração',
  robots: { index: false, follow: false },
}

export default function AdminGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-MZ" className={hanken.variable}>
      <body>{children}</body>
    </html>
  )
}
