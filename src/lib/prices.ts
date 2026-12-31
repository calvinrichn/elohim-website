import { cache } from 'react'
import { packageByName, priceSections, serviceOfPackage, serviceOfSection, shortNames, type PriceSection } from './catalogue'
import type { Localised } from './content'
import { englishPrice, localised, readPublished } from './supabase-server'
import { slugify } from './utils'

export type PriceItem = { slug: string; name: Localised; price: Localised; details: { pt: string[]; en: string[] }; service: string | null; onHome: boolean }
export type PriceList = { slug: string; title: Localised; short: Localised; intro: Localised; note: Localised | null; service: string | null; items: PriceItem[] }

/** Shown on the home page until someone chooses others in the admin area. */
const homePackages = [
  'Câmaras analógicas Full Color HD, kit de 4 câmaras',
  'Pacote 1: Motor D3 (portões até 300 kg)',
  'Alarme de intrusão',
  'Casa T3',
  'Loja pequena, até 30 m²',
  'Diagnóstico / detecção de avaria / curto-circuito',
]

const itemSlug = (section: string, name: string) => `${section}-${slugify(name)}`

function fromCatalogue(section: PriceSection): PriceList {
  return {
    slug: section.id,
    title: section.title,
    short: shortNames[section.id] ?? section.title,
    intro: section.intro,
    note: section.note ?? null,
    service: serviceOfSection[section.id] ?? null,
    items: section.packages.map((item) => {
      const details = [...(item.details ?? []), ...(item.note ? [item.note] : [])]
      return {
        slug: itemSlug(section.id, item.name.pt),
        name: item.name,
        price: item.price,
        details: { pt: details.map((detail) => detail.pt), en: details.map((detail) => detail.en) },
        service: serviceOfPackage[item.name.pt] ?? null,
        onHome: homePackages.includes(item.name.pt),
      }
    }),
  }
}

export const builtInPrices: PriceList[] = priceSections.map(fromCatalogue)

type SectionRow = { slug: string; title: string; title_en: string | null; short_title: string; short_title_en: string | null; intro: string | null; intro_en: string | null; note: string | null; note_en: string | null; service_slug: string | null }
type ItemRow = { slug: string; section_slug: string; service_slug: string | null; name: string; name_en: string | null; price: string; price_en: string | null; details: string[]; details_en: string[]; on_home: boolean }

/** Price lists of the admin area, or those of src/lib/catalogue.ts while there is no database. Empty lists are left out. */
export const getPriceLists = cache(async (): Promise<PriceList[]> => {
  const [sections, items] = await Promise.all([
    readPublished<SectionRow>('price_sections', 'slug,title,title_en,short_title,short_title_en,intro,intro_en,note,note_en,service_slug'),
    readPublished<ItemRow>('price_items', 'slug,section_slug,service_slug,name,name_en,price,price_en,details,details_en,on_home'),
  ])
  if (!sections || !items) return builtInPrices
  return sections
    .map((section) => ({
      slug: section.slug,
      title: localised(section.title, section.title_en),
      short: localised(section.short_title, section.short_title_en),
      intro: localised(section.intro ?? '', section.intro_en),
      note: section.note ? localised(section.note, section.note_en) : null,
      service: section.service_slug,
      items: items
        .filter((item) => item.section_slug === section.slug)
        .map((item) => ({
          slug: item.slug,
          name: localised(item.name, item.name_en),
          price: { pt: item.price, en: item.price_en?.trim() || englishPrice(item.price) },
          details: { pt: item.details, en: item.details_en.length ? item.details_en : item.details },
          service: item.service_slug,
          onHome: item.on_home,
        })),
    }))
    .filter((section) => section.items.length > 0)
})

/** The lists shown on a service page: its own, and single rows of other lists that point to it. */
export function pricesForService(lists: PriceList[], service: string): PriceList[] {
  return lists.flatMap((list) => {
    if (list.service === service) return [list]
    const items = list.items.filter((item) => item.service === service)
    return items.length ? [{ ...list, note: null, items }] : []
  })
}

/** One row by its original section and name. Null once it is deleted in the admin area; an unknown name breaks the build. */
export function findPrice(lists: PriceList[], section: string, name: string): PriceItem | null {
  packageByName(section, name)
  const slug = itemSlug(section, name)
  return lists.flatMap((list) => list.items).find((item) => item.slug === slug) ?? null
}
