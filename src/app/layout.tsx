import type { Metadata, Viewport } from 'next'
import { siteUrl } from '@/lib/seo'
import { getSettings } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const { fullName, logo } = await getSettings()
  return {
    metadataBase: new URL(siteUrl),
    title: { default: fullName, template: `%s | ${fullName}` },
    applicationName: fullName,
    icons: { icon: logo ?? [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon.svg', type: 'image/svg+xml' }] },
  }
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#111923' }

/** Only shared metadata. <html> is written further down, by the public site (in the page's language) and by the admin area. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children
}
