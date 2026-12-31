import type { Metadata } from 'next'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import { ProductCard } from '@/components/taste/ProductCard'
import { serviceGroups, type Lang } from '@/lib/content'
import { getProducts } from '@/lib/products'
import { pageMetadata } from '@/lib/seo'
import { getServices } from '@/lib/services'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/produtos',
    title: t('products.produtos-de-seguranca-e-electricidade'),
    description: t('products.camaras-cercas-electricas-motores-de-portao'),
  })
}

export default async function ProductsPage({ params: { locale } }: { params: { locale: Lang } }) {
  const t = await getTexts(locale)
  const [products, services] = await Promise.all([getProducts(), getServices()])
  const groupOf = (slug: string) => services.find((service) => service.slug === slug)?.category
  const groups = [
    ...serviceGroups.map((group) => ({ id: group.id as string, label: t(`groups.${group.id}`), items: products.filter((product) => groupOf(product.service) === group.id) })),
    { id: 'outros', label: t('general.outros-produtos'), items: products.filter((product) => !groupOf(product.service)) },
  ].filter((group) => group.items.length > 0)

  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('general.produtos-que-fornecemos-e-instalamos')}
        lead={t('products.precos-indicativos-em-meticais-o-valor')}
      >
        {groups.length > 1 && groups.map((group) => <a className="btn btn--line" key={group.id} href={`#${group.id}`}>{group.label}</a>)}
      </PageHead>
      {groups.map((group, index) => (
        <section className={`section${index % 2 ? ' mist' : ''}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-h`}>
          <div className="wrap">
            <div className="head"><h2 id={`${group.id}-h`}>{group.label}</h2></div>
            <ul className="cards">{group.items.map((product) => <ProductCard key={product.slug} product={product} locale={locale} />)}</ul>
          </div>
        </section>
      ))}
      {groups.length === 0 && <section className="section"><div className="wrap"><p className="lead">{t('products.estamos-a-actualizar-a-lista-peca')}</p></div></section>}
      <Close locale={locale} />
    </main>
  )
}
