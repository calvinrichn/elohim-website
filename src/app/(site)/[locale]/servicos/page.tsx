import type { Metadata } from 'next'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import { ServiceCard } from '@/components/taste/ServiceCard'
import { serviceGroups, type Lang } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { getServices } from '@/lib/services'
import { WhatsAppLink } from '@/components/taste/WhatsAppLink'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/servicos',
    title: t('services.servicos-de-seguranca-electronica-e-electricidade'),
    description: t('services.cctv-alarmes-cerca-electrica-portoes-automaticos'),
  })
}

export default async function ServicesPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const t = await getTexts(locale)
  const services = await getServices()
  const inGroup = (id: string) => services.filter((service) => service.category === id)
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('general.servicos-de-seguranca-e-electricidade')}
        lead={t('services.para-casas-condominios-lojas-escritorios-armazens')}
      >
        {serviceGroups.map((group) => <a className="btn btn--line" key={group.id} href={`#${group.id}`}>{t(`groups.${group.id}`)}</a>)}
      </PageHead>

      {serviceGroups.map((group, index) => (
        <section className={`section${index % 2 ? ' mist' : ''}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-h`}>
          <div className="wrap">
            <div className="head"><h2 id={`${group.id}-h`}>{t(`groups.${group.id}`)}</h2></div>
            <ul className="cards">
              {inGroup(group.id).map((service) => <ServiceCard key={service.slug} service={service} locale={locale} />)}
              {group.id === 'electricidade' && (
                <li className="card card--ask night" style={{ '--free-2': 2 - (inGroup(group.id).length % 2), '--free-3': 3 - (inGroup(group.id).length % 3) } as React.CSSProperties}>
                  <div className="card__body">
                    <h3>{t('services.nao-sabe-que-servico-escolher')}</h3>
                    <p className="small">{t('services.envie-uma-fotografia-do-quadro-do')}</p>
                    <WhatsAppLink className="btn btn--line" locale={locale} message={t('services.whatsapp')}>{t('services.enviar-fotografia')}</WhatsAppLink>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </section>
      ))}
      <Close locale={locale} />
    </main>
  )
}
