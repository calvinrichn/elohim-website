import type { Metadata } from 'next'
import type { Lang } from './content'
import { getSettings } from './site'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://elohim-security-electric.com'

/** Title, description, canonical, language alternates and share card for one public page. */
export async function pageMetadata({ locale, path = '', title, description }: { locale: Lang; path?: string; title: string; description: string }): Promise<Metadata> {
  const { fullName, shareImage } = await getSettings()
  const image = shareImage ?? '/share.jpg'
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { pt: `/pt${path}`, en: `/en${path}`, 'x-default': `/pt${path}` },
    },
    openGraph: { type: 'website', siteName: fullName, title, description, url: `/${locale}${path}`, locale: locale === 'pt' ? 'pt_MZ' : 'en', images: [{ url: image, alt: fullName, ...(!shareImage && { width: 1200, height: 630 }) }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

/** JSON-LD, with "<" escaped so that content can never close the script element. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
