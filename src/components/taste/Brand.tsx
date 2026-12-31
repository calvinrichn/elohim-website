import Image from 'next/image'
import Link from 'next/link'
import { LogoMark } from '@/components/LogoMark'
import type { Lang } from '@/lib/content'

export type BrandInfo = { name: string; tagline: string; logo: string | null; logoWithName: boolean }

/** The logo sent in the admin area, or the original mark, and the name beside it. */
export function Brand({ locale, brand, onClick }: { locale: Lang; brand: BrandInfo; onClick?: () => void }) {
  const showName = !brand.logo || brand.logoWithName
  return (
    <Link className="brand" href={`/${locale}`} onClick={onClick}>
      {brand.logo
        ? <Image className="brand__logo" src={brand.logo} alt={showName ? '' : brand.name} width={200} height={48} unoptimized />
        : <LogoMark size={46} className="brand__mark" />}
      {showName && (
        <span className="brand__name" translate="no">
          <strong>{brand.name}</strong>
          {brand.tagline && <span>{brand.tagline}</span>}
        </span>
      )}
    </Link>
  )
}
