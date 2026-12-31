import Image from 'next/image'
import type { Lang } from '@/lib/content'
import { servicePhoto } from '@/lib/photos'
import type { SiteService } from '@/lib/services'
import { Photo } from './Photo'

/** The photograph uploaded for the service in the admin area, or the site's own for that kind of work. */
export function ServicePicture({ service, locale, sizes, priority, decorative }: { service: SiteService; locale: Lang; sizes: string; priority?: boolean; decorative?: boolean }) {
  if (service.image) {
    return <Image src={service.image} width={1200} height={900} alt={decorative ? '' : service.title[locale]} sizes={sizes} priority={priority} />
  }
  return <Photo name={servicePhoto(service.slug)} locale={locale} sizes={sizes} priority={priority} decorative={decorative} />
}
