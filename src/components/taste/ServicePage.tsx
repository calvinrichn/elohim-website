import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { steps, type Lang } from '@/lib/content'
import { getPriceLists, pricesForService, type PriceList } from '@/lib/prices'
import { getProducts, type Product } from '@/lib/products'
import { getServices, toOptions, type SiteService } from '@/lib/services'
import { jsonLd, pageMetadata, siteUrl } from '@/lib/seo'
import { PageHead } from './PageHead'
import { PriceRows } from './PriceRows'
import { ProductCard } from './ProductCard'
import { QuoteForm } from './QuoteForm'
import { ServiceCard } from './ServiceCard'
import { ServicePicture } from './ServicePicture'
import { WhatsAppLink } from './WhatsAppLink'
import { getSettings, getTexts } from '@/lib/site'

async function serviceMetadata(service: SiteService, locale: Lang): Promise<Metadata> {
  const t = await getTexts(locale)
  return pageMetadata({
    locale,
    path: `/servicos/${service.slug}`,
    title: `${service.title[locale]} ${t('service.zona')}`,
    description: service.lead[locale],
  })
}

async function ServiceView({ service, services, sections, products, locale }: { service: SiteService; services: SiteService[]; sections: PriceList[]; products: Product[]; locale: Lang }) {
  const base = `/${locale}`
  const t = await getTexts(locale)
  const { fullName } = await getSettings()
  const range = service.price
  const siblings = services.filter((item) => item.category === service.category)
  const start = siblings.indexOf(service)
  const related = [...siblings.slice(start + 1), ...siblings.slice(0, start)].slice(0, 3)
  const url = `${siteUrl}${base}/servicos/${service.slug}`

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Service', name: service.title[locale], description: service.lead[locale], url, areaServed: ['Matola', 'Maputo'], provider: { '@type': 'Electrician', name: fullName, url: `${siteUrl}${base}` } },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: t('general.servicos'), item: `${siteUrl}${base}/servicos` },
                { '@type': 'ListItem', position: 2, name: service.title[locale], item: url },
              ],
            },
          ],
        })}
      />
      <PageHead
        locale={locale}
        crumbs={[{ href: `${base}/servicos`, label: t('general.servicos') }]}
        title={service.title[locale]}
        lead={service.lead[locale]}
        media={<ServicePicture service={service} locale={locale} priority sizes="(min-width: 900px) 500px, 100vw" />}
      >
        <a className="btn btn--primary" href="#orcamento">{t('general.cta')}</a>
        <WhatsAppLink className="btn btn--line" locale={locale} message={t('general.whatsapp-assunto').replace('{assunto}', service.title[locale])}>
          {t('general.escrever-no-whatsapp')}
        </WhatsAppLink>
      </PageHead>

      <section className="section" aria-labelledby="includes-h">
        <div className="wrap split split--wide">
          <div className="head">
            <h2 id="includes-h">{t('service.o-que-o-servico-inclui')}</h2>
            <p className="lead">{t('service.a-lista-final-fica-escrita-no')}</p>
          </div>
          <ul className="checks">
            {service.includes[locale].map((item) => <li key={item}><Check size={20} aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="section mist" aria-labelledby="price-h">
        <div className="wrap">
          <div className="head head--row">
            <h2 id="price-h">{t('service.precos')}{range ? `: ${range[locale]}` : `: ${t('general.on-request').toLowerCase()}`}</h2>
            <p className="lead">
              {range
                ? t('service.valores-indicativos-em-meticais-o-orcamento')
                : t('service.este-servico-nao-tem-tabela-damos')}
            </p>
            <Link className="link" href={`${base}/precos`}>{t('service.ver-todos-os-precos')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          {sections.map((section) => (
            <div key={section.slug} style={{ marginTop: 32 }}>
              {sections.length > 1 && <h3 style={{ marginBottom: 14 }}>{section.title[locale]}</h3>}
              <PriceRows items={section.items} locale={locale} heading={sections.length > 1 ? 'h4' : 'h3'} />
              {section.note && <p className="small" style={{ marginTop: 16, maxWidth: '80ch' }}>{section.note[locale]}</p>}
            </div>
          ))}
        </div>
      </section>

      {products.length > 0 && (
        <section className="section" aria-labelledby="products-h">
          <div className="wrap">
            <div className="head head--row">
              <h2 id="products-h">{t('service.produtos-deste-servico')}</h2>
              <Link className="link" href={`${base}/produtos`}>{t('general.ver-todos-os-produtos')} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="cards">{products.map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</ul>
          </div>
        </section>
      )}

      <section className="section" id="orcamento" aria-labelledby="quote-h">
        <div className="wrap split split--wide">
          <div>
            <div className="head"><h2 id="quote-h">{t('service.pedir-orcamento-para-este-servico')}</h2></div>
            <ol className="steps steps--stack">
              {steps.map((step, index) => <li key={step.name.pt}><h3>{t(`steps.${index}.name`)}</h3><p>{t(`steps.${index}.text`)}</p></li>)}
            </ol>
          </div>
          <div className="panel"><QuoteForm locale={locale} services={toOptions(services)} defaultService={service.slug} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section mist" aria-labelledby="related-h">
          <div className="wrap">
            <div className="head head--row">
              <h2 id="related-h">{t('service.outros-servicos')}</h2>
              <Link className="link" href={`${base}/servicos`}>{t('general.ver-todos-os-servicos')} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="cards">{related.map((item) => <ServiceCard key={item.slug} service={item} locale={locale} />)}</ul>
          </div>
        </section>
      )}
    </main>
  )
}

type PageProps = { params: { locale: string } }

/** Metadata and page of one service. A service hidden or deleted in the admin area answers "not found". */
export function servicePage(slug: string) {
  return {
    async generateMetadata({ params }: PageProps): Promise<Metadata> {
      const service = (await getServices()).find((item) => item.slug === slug)
      return service ? serviceMetadata(service, params.locale as Lang) : {}
    },
    async Page({ params }: PageProps) {
      const [services, lists, products] = await Promise.all([getServices(), getPriceLists(), getProducts()])
      const service = services.find((item) => item.slug === slug)
      if (!service) notFound()
      return <ServiceView service={service} services={services} sections={pricesForService(lists, slug)} products={products.filter((item) => item.service === slug)} locale={params.locale as Lang} />
    },
  }
}
