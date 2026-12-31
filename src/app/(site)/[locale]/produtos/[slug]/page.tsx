import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import { ProductCard } from '@/components/taste/ProductCard'
import { WhatsAppLink } from '@/components/taste/WhatsAppLink'
import type { Lang } from '@/lib/content'
import { getProducts } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'
import { getServices } from '@/lib/services'
import { getTexts } from '@/lib/site'

type Props = { params: { locale: Lang; slug: string } }

export async function generateMetadata({ params: { locale, slug } }: Props): Promise<Metadata> {
  const product = (await getProducts()).find((item) => item.slug === slug)
  if (!product) return {}
  const t = await getTexts(locale)
  return pageMetadata({ locale, path: `/produtos/${slug}`, title: `${product.name[locale]}: ${product.price?.[locale] ?? t('general.on-request')}`, description: product.description[locale].slice(0, 160) })
}

export default async function ProductPage({ params: { locale, slug } }: Props) {
  const [products, services] = await Promise.all([getProducts(), getServices()])
  const product = products.find((item) => item.slug === slug)
  if (!product) notFound()
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  const base = `/${locale}`
  const service = services.find((item) => item.slug === product.service)
  const others = products.filter((item) => item.slug !== slug)
  const related = [...others.filter((item) => item.service === product.service), ...others.filter((item) => item.service !== product.service)].slice(0, 3)
  const [cover, ...more] = product.images

  return (
    <main id="top">
      <PageHead
        locale={locale}
        crumbs={[{ href: `${base}/produtos`, label: t('product.produtos') }]}
        title={product.name[locale]}
        lead={product.description[locale]}
        media={cover ? <Image src={cover} alt={product.name[locale]} width={1200} height={900} sizes="(min-width: 900px) 500px, 100vw" priority /> : undefined}
      >
        <p className="price price--big">{product.price?.[locale] ?? t('general.on-request')}</p>
        <Link className="btn btn--primary" href={`${base}/orcamento?servico=${product.service}&produto=${product.slug}`}>{t('general.cta')}</Link>
        <WhatsAppLink className="btn btn--line" locale={locale} message={t('general.whatsapp-assunto').replace('{assunto}', product.name[locale])}>
          {t('general.escrever-no-whatsapp')}
        </WhatsAppLink>
      </PageHead>

      {(product.includes[locale].length > 0 || product.brand || service) && (
        <section className="section" aria-labelledby="includes-h">
          <div className="wrap split split--wide">
            <div className="head">
              <h2 id="includes-h">{t('product.o-que-esta-incluido')}</h2>
              {product.brand && <p className="lead">{t('product.marca')}: {product.brand}</p>}
              {service && <Link className="link" style={{ justifySelf: 'start' }} href={`${base}/servicos/${service.slug}`}>{t('product.ver-o-servico')}: {service.title[locale]} <ArrowRight size={18} aria-hidden="true" /></Link>}
            </div>
            <ul className="checks">
              {(product.includes[locale].length ? product.includes : service?.includes ?? product.includes)[locale].map((item) => <li key={item}><Check size={20} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="section section--tight" aria-label={pt ? 'Mais fotografias' : 'More photos'}>
          <ul className="wrap job__photos">
            {more.map((image, index) => (
              <li key={image}><Image src={image} width={1200} height={900} alt={`${product.name[locale]}, ${pt ? 'fotografia' : 'photo'} ${index + 2}`} sizes="(min-width: 700px) 50vw, 100vw" /></li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="section mist" aria-labelledby="related-h">
          <div className="wrap">
            <div className="head head--row">
              <h2 id="related-h">{t('general.outros-produtos')}</h2>
              <Link className="link" href={`${base}/produtos`}>{t('general.ver-todos-os-produtos')} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <ul className="cards">{related.map((item) => <ProductCard key={item.slug} product={item} locale={locale} />)}</ul>
          </div>
        </section>
      )}
      <Close locale={locale} />
    </main>
  )
}
