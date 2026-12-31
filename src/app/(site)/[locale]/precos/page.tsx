import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import { PriceRows } from '@/components/taste/PriceRows'
import type { Lang } from '@/lib/content'
import { getPriceLists } from '@/lib/prices'
import { pageMetadata } from '@/lib/seo'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/precos',
    title: t('prices.pacotes-e-precos-indicativos'),
    description: t('prices.faixas-de-preco-em-meticais-para'),
  })
}

export default async function PricesPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  const lists = await getPriceLists()
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('prices.pacotes-e-precos-indicativos')}
        lead={t('prices.valores-em-meticais-mzn-para-planear')}
      />
      <nav className="jump" aria-label={pt ? 'Categorias de preços' : 'Price categories'}>
        <ul className="wrap">
          {lists.map((section) => <li key={section.slug}><a href={`#${section.slug}`}>{section.short[locale]}</a></li>)}
        </ul>
      </nav>
      <div className="wrap">
        {lists.map((section) => (
          <section className="price-section split split--wide" id={section.slug} key={section.slug} aria-labelledby={`${section.slug}-h`}>
            <div className="head">
              <h2 id={`${section.slug}-h`}>{section.title[locale]}</h2>
              {section.intro[locale] && <p className="lead">{section.intro[locale]}</p>}
              <Link className="link" style={{ justifySelf: 'start' }} href={`/${locale}/orcamento${section.service ? `?servico=${section.service}` : ''}`} aria-label={`${pt ? 'Pedir este orçamento' : 'Request this quote'}: ${section.title[locale]}`}>
                {t('prices.pedir-este-orcamento')} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <PriceRows items={section.items} locale={locale} />
              {section.note && <p className="note">{section.note[locale]}</p>}
            </div>
          </section>
        ))}
      </div>
      <Close locale={locale} />
    </main>
  )
}
