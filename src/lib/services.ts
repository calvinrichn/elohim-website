import { cache } from 'react'
import { pricingOverviewByService } from './catalogue'
import { services as builtIn, type Localised, type Service } from './content'
import { englishPrice, localised, readPublished, usableImage } from './supabase-server'

export type SiteService = Service & {
  /** Null when there is no price to show ("Sob consulta"). */
  price: Localised | null
  /** Photograph uploaded in the admin area; null uses the one of src/lib/photos.ts. */
  image: string | null
  onHome: boolean
}

type Row = {
  slug: string
  category: 'security' | 'electricity'
  title: string
  title_en: string | null
  short_description: string
  short_description_en: string | null
  description: string
  description_en: string | null
  features: string[]
  features_en: string[]
  price_example: string | null
  image_url: string | null
  on_home: boolean
}

/** Shown on the home page until someone chooses others in the admin area. */
export const homeServices = ['cctv', 'cerca-eletrica', 'portao-automatico', 'alarme', 'eletricidade-residencial', 'energia-solar']

const columns =
  'slug,category,title,title_en,short_description,short_description_en,description,description_en,features,features_en,price_example,image_url,on_home'

function fromRow(row: Row): SiteService {
  const price = row.price_example?.trim()
  return {
    slug: row.slug,
    category: row.category === 'security' ? 'seguranca' : 'electricidade',
    title: localised(row.title, row.title_en),
    short: localised(row.short_description, row.short_description_en),
    lead: localised(row.description, row.description_en),
    includes: { pt: row.features, en: row.features_en.length ? row.features_en : row.features },
    price: price ? { pt: price, en: englishPrice(price) } : null,
    image: usableImage(row.image_url),
    onHome: row.on_home,
  }
}

/**
 * The services of the site: those of the admin area once the database is connected and has any,
 * otherwise the ones written in src/lib/content.ts.
 */
export const getServices = cache(async (): Promise<SiteService[]> => {
  const rows = await readPublished<Row>('services', columns)
  if (rows?.length) return rows.map(fromRow)
  return builtIn.map((service) => ({ ...service, price: pricingOverviewByService[service.slug] ?? null, image: null, onHome: homeServices.includes(service.slug) }))
})

/** What the menu and the quote form need, small enough to send to the browser. */
export type ServiceOption = Pick<Service, 'slug' | 'category' | 'title'>
export const toOptions = (services: SiteService[]): ServiceOption[] => services.map(({ slug, category, title }) => ({ slug, category, title }))
