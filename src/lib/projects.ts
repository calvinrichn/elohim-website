import { cache } from 'react'
import type { Localised } from './content'
import { localised, readPublished, usableImage } from './supabase-server'

export type PublishedProject = {
  slug: string
  category: string
  title: Localised
  description: Localised
  location: string
  /** The cover first. */
  images: string[]
}

type Row = {
  slug: string
  category: string
  title: string
  title_en: string | null
  description: string
  description_en: string | null
  location: string
  images: string[]
  cover_image: string | null
}

/** Projects published in the admin area. Empty when there are none or the database does not answer. */
export const getPublishedProjects = cache(async (): Promise<PublishedProject[]> => {
  const rows = await readPublished<Row>('projects', 'slug,category,title,title_en,description,description_en,location,images,cover_image')
  return (rows ?? []).map((row) => ({
    slug: row.slug,
    category: row.category,
    title: localised(row.title, row.title_en),
    description: localised(row.description, row.description_en),
    location: row.location,
    images: Array.from(new Set([row.cover_image, ...row.images].map(usableImage))).filter((image): image is string => image !== null),
  }))
})
