import type { Lang } from '@/lib/content'
import type { PriceItem } from '@/lib/prices'

export function PriceRows({ items, locale, heading: Heading = 'h3' }: { items: PriceItem[]; locale: Lang; heading?: 'h3' | 'h4' }) {
  return (
    <ul className="rows rows--price">
      {items.map((item) => (
        <li key={item.slug}>
          <Heading className="rows__name">{item.name[locale]}</Heading>
          <p className="price">{item.price[locale].split(' · ').map((part) => <span key={part} style={{ display: 'block' }}>{part}</span>)}</p>
          {item.details[locale].length > 0 && <p className="small">{item.details[locale].map((detail) => detail.replace(/\.$/, '')).join('. ')}.</p>}
        </li>
      ))}
    </ul>
  )
}
