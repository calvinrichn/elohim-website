import { cache } from 'react'
import type { Localised, PropertyType } from './content'
import { spaces } from './page-content'
import { photos } from './photos'
import { builtInPrices } from './prices'
import { localised, readPublished, usableImage } from './supabase-server'

/** A kind of place on /projetos: what is usually proposed for it. */
export type Space = { slug: string; type: string; title: Localised; text: Localised; image: string | null; services: string[]; priceItem: string | null }

export const builtInSpaces: Space[] = spaces.map(({ type, title, text, photo, services, price: [section, name] }) => ({
  slug: type satisfies PropertyType,
  type,
  title,
  text,
  image: photos[photo].src,
  services,
  priceItem: builtInPrices.find((list) => list.slug === section)?.items.find((item) => item.name.pt === name)?.slug ?? null,
}))

type Row = { slug: string; property_type: string; title: string; title_en: string | null; text: string; text_en: string | null; image_url: string | null; services: string[]; price_item_slug: string | null }

export const getSpaces = cache(async (): Promise<Space[]> => {
  const rows = await readPublished<Row>('spaces', 'slug,property_type,title,title_en,text,text_en,image_url,services,price_item_slug')
  if (!rows?.length) return builtInSpaces
  return rows.map((row) => ({
    slug: row.slug,
    type: row.property_type,
    title: localised(row.title, row.title_en),
    text: localised(row.text, row.text_en),
    image: usableImage(row.image_url),
    services: row.services,
    priceItem: row.price_item_slug,
  }))
})
