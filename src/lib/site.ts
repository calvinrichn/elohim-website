import { notFound } from 'next/navigation'
import { isValidLocale } from '@/i18n'
import { cache } from 'react'
import { company, questions, type Lang, type Localised } from './content'
import { commercialConditions, privacySections } from './catalogue'
import { photos, type PhotoKey } from './photos'
import { localised, readPublished, usableImage } from './supabase-server'
import { texts, type TextKey } from './texts'

export type Contact = { name: string; phones: string[]; email: string | null }
export type SiteSettings = {
  /** The two lines beside the logo. */
  name: string
  tagline: string
  /** Search results, share cards and the company data for Google. */
  fullName: string
  /** Beside the copyright sign. */
  legalName: string
  logo: string | null
  logoWithName: boolean
  shareImage: string | null
  phone: string
  /** Digits only, with the country code. */
  whatsapp: string
  address: Localised | null
  hours: Localised | null
  facebook: string | null
  instagram: string | null
  photos: Partial<Record<PhotoKey, { url: string; alt: string }>>
  /** Sentences changed in the admin area, by key of src/lib/texts.ts. */
  texts: Record<string, Partial<Localised>>
}

export const defaultWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '258868787373'
const builtIn: SiteSettings = { name: company.name, tagline: company.tagline, fullName: company.fullName, legalName: company.legalName, logo: null, logoWithName: true, shareImage: null, phone: company.phone, whatsapp: defaultWhatsApp, address: null, hours: null, facebook: null, instagram: null, photos: {}, texts: {} }

type SettingsRow = {
  company_name: string | null
  tagline: string | null
  legal_name: string | null
  logo_url: string | null
  logo_with_name: boolean
  share_image_url: string | null
  phone: string | null
  whatsapp: string | null
  address: string | null
  address_en: string | null
  hours: string | null
  hours_en: string | null
  facebook_url: string | null
  instagram_url: string | null
  photos: Record<string, { url?: string; alt?: string }> | null
  texts: Record<string, Partial<Localised>> | null
}

const link = (value: string | null) => (value && /^https:\/\//.test(value) ? value : null)
const optional = (pt: string | null, en: string | null) => (pt?.trim() ? localised(pt.trim(), en) : null)

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const row = (await readPublished<SettingsRow>('site_settings', 'company_name,tagline,legal_name,logo_url,logo_with_name,share_image_url,phone,whatsapp,address,address_en,hours,hours_en,facebook_url,instagram_url,photos,texts'))?.[0]
  if (!row) return builtIn
  const replaced: SiteSettings['photos'] = {}
  for (const [key, value] of Object.entries(row.photos ?? {})) {
    const url = usableImage(value.url)
    const alt = value.alt?.trim() || ''
    // Without an address it is the original photograph with another description.
    if ((url || alt) && key in photos) replaced[key as PhotoKey] = { url: url ?? '', alt }
  }
  const name = row.company_name?.trim() || builtIn.name
  const tagline = row.company_name === null ? builtIn.tagline : row.tagline?.trim() ?? ''
  return {
    name,
    tagline,
    fullName: `${name} ${tagline}`.trim(),
    legalName: row.legal_name?.trim() || builtIn.legalName,
    logo: usableImage(row.logo_url),
    logoWithName: row.logo_with_name,
    shareImage: usableImage(row.share_image_url),
    phone: row.phone?.trim() || builtIn.phone,
    whatsapp: row.whatsapp?.replace(/\D/g, '') || builtIn.whatsapp,
    address: optional(row.address, row.address_en),
    hours: optional(row.hours, row.hours_en),
    facebook: link(row.facebook_url),
    instagram: link(row.instagram_url),
    photos: replaced,
    texts: row.texts ?? {},
  }
})

/** The sentences of one language: those changed in the admin area, otherwise the originals. */
export const getTexts = cache(async (locale: Lang) => {
  // An address such as /x.html reaches the pages as if it were a language.
  if (!isValidLocale(locale)) notFound()
  const changed = (await getSettings()).texts
  return (key: TextKey): string => changed[key]?.[locale]?.trim() || texts[key][locale]
})

/** Terms and privacy, section by section. */
export const getLegalSections = cache(async (page: 'terms' | 'privacy'): Promise<{ title: Localised; lines: { pt: string[]; en: string[] } }[]> => {
  const rows = await readPublished<{ page: string; title: string; title_en: string | null; lines: string[]; lines_en: string[] }>('legal_sections', 'page,title,title_en,lines,lines_en')
  const own = rows?.filter((row) => row.page === page && row.lines.length > 0)
  if (own?.length) return own.map((row) => ({ title: localised(row.title, row.title_en), lines: { pt: row.lines, en: row.lines_en.length ? row.lines_en : row.lines } }))
  return (page === 'terms' ? commercialConditions : privacySections).map(({ title, lines }) => ({ title, lines: { pt: lines.map((line) => line.pt), en: lines.map((line) => line.en) } }))
})

export const getContacts = cache(async (): Promise<Contact[]> => {
  const rows = await readPublished<{ name: string; phone: string; phone2: string | null; email: string | null }>('contacts', 'name,phone,phone2,email')
  if (!rows?.length) return company.contacts
  return rows.map((row) => ({ name: row.name, phones: [row.phone, row.phone2].filter((phone): phone is string => Boolean(phone)), email: row.email }))
})

export const getQuestions = cache(async (): Promise<{ q: Localised; a: Localised }[]> => {
  const rows = await readPublished<{ question: string; question_en: string | null; answer: string; answer_en: string | null }>('faqs', 'question,question_en,answer,answer_en')
  return rows?.map((row) => ({ q: localised(row.question, row.question_en), a: localised(row.answer, row.answer_en) })) ?? questions
})

export type Testimonial = { name: string; place: string; text: Localised }

/** Only what real clients said and Elohim typed in the admin area: there are none by default. */
export const getTestimonials = cache(async (): Promise<Testimonial[]> => {
  const rows = await readPublished<{ name: string; place: string; text: string; text_en: string | null }>('testimonials', 'name,place,text,text_en')
  return rows?.map((row) => ({ name: row.name, place: row.place, text: localised(row.text, row.text_en) })) ?? []
})
