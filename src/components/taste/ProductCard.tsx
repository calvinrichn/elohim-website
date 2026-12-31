import Image from 'next/image'
import Link from 'next/link'
import { getTexts } from '@/lib/site'
import type { Lang } from '@/lib/content'
import type { Product } from '@/lib/products'

export async function ProductCard({ product, locale }: { product: Product; locale: Lang }) {
  const t = await getTexts(locale)
  return (
    <li className="card">
      {product.images[0] && (
        <div className="card__img">
          <Image src={product.images[0]} alt="" width={800} height={600} sizes="(min-width: 1000px) 400px, (min-width: 600px) 50vw, 36vw" />
        </div>
      )}
      <div className="card__body">
        <h3><Link href={`/${locale}/produtos/${product.slug}`}>{product.name[locale]}</Link></h3>
        <p className="small">{product.brand ? `${product.brand}. ` : ''}{product.description[locale]}</p>
        <p className="price">{product.price?.[locale] ?? t('general.on-request')}</p>
      </div>
    </li>
  )
}
