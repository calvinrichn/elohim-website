import Link from 'next/link'
import type { Lang } from '@/lib/content'
import { getTexts } from '@/lib/site'
import type { SiteService } from '@/lib/services'
import { ServicePicture } from './ServicePicture'

export async function ServiceCard({ service, locale }: { service: SiteService; locale: Lang }) {
  const t = await getTexts(locale)
  return (
    <li className="card">
      <div className="card__img">
        <ServicePicture service={service} locale={locale} decorative sizes="(min-width: 1000px) 400px, (min-width: 600px) 50vw, 100vw" />
      </div>
      <div className="card__body">
        <h3><Link href={`/${locale}/servicos/${service.slug}`}>{service.title[locale]}</Link></h3>
        <p className="small">{service.short[locale]}</p>
        <p className="price">{service.price?.[locale] ?? t('general.on-request')}</p>
      </div>
    </li>
  )
}
