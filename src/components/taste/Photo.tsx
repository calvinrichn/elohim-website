import Image from 'next/image'
import { photos, type PhotoKey } from '@/lib/photos'
import { getSettings } from '@/lib/site'
import type { Lang } from '@/lib/content'

/** A photograph of src/lib/photos.ts, or the one that replaced it in the admin area, where its description can also be changed. */
export async function Photo({ name, locale, sizes, className, priority, decorative }: {
  name: PhotoKey
  locale: Lang
  sizes: string
  className?: string
  priority?: boolean
  /** The words beside it already say what it shows. */
  decorative?: boolean
}) {
  const photo = photos[name]
  const replaced = (await getSettings()).photos[name]
  return (
    <Image
      className={className}
      src={replaced?.url || photo.src}
      width={photo.width}
      height={photo.height}
      alt={decorative ? '' : replaced ? replaced.alt : photo.alt[locale]}
      sizes={sizes}
      priority={priority}
    />
  )
}
