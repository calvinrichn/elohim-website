import type { Metadata } from 'next'
import { QuoteForm } from '@/components/taste/QuoteForm'
import { PageHead } from '@/components/taste/PageHead'
import { steps, type Lang } from '@/lib/content'
import { getProducts } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'
import { getServices, toOptions } from '@/lib/services'
import { WhatsAppLink } from '@/components/taste/WhatsAppLink'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/orcamento',
    title: t('general.pedir-orcamento'),
    description: t('quote.peca-um-orcamento-de-seguranca-electronica'),
  })
}

export default async function QuotePage({ params, searchParams }: { params: { locale: Lang }; searchParams: { servico?: string | string[]; local?: string | string[]; produto?: string | string[] } }) {
  const { locale } = params
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  const one = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value)
  const service = one(searchParams.servico)
  const property = one(searchParams.local)
  const [all, products] = await Promise.all([getServices(), getProducts()])
  const services = toOptions(all)
  const product = products.find((item) => item.slug === one(searchParams.produto))
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('general.pedir-orcamento')}
        lead={t('quote.gratuito-em-obras-acima-de-20')}
      />
      <section className="section" aria-labelledby="form-h">
        <div className="wrap split">
          <div className="panel">
            <h2 id="form-h" style={{ marginBottom: 24, fontSize: '1.75rem' }}>{t('quote.o-seu-pedido')}</h2>
            <QuoteForm key={`${service}-${property}-${product?.slug}`} locale={locale} services={services} defaultService={service} defaultProperty={property} defaultMessage={product && `${pt ? 'Produto' : 'Product'}: ${product.name[locale]}`} />
          </div>
          <div>
            <div className="head"><h2 style={{ fontSize: '1.75rem' }}>{t('quote.o-que-acontece-a-seguir')}</h2></div>
            <ol className="steps steps--stack">
              {steps.map((step, index) => <li key={step.name.pt}><h3>{t(`steps.${index}.name`)}</h3><p>{t(`steps.${index}.text`)}</p></li>)}
            </ol>
            <p style={{ marginTop: 28 }}>
              {t('quote.prefere-escrever-directamente')}{' '}
              <WhatsAppLink locale={locale}>{t('quote.abrir-o-whatsapp')}</WhatsAppLink>.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
