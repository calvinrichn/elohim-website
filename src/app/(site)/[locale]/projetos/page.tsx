import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import type { Lang } from '@/lib/content'
import { getPriceLists } from '@/lib/prices'
import { getPublishedProjects } from '@/lib/projects'
import { pageMetadata } from '@/lib/seo'
import { getServices } from '@/lib/services'
import { getTexts } from '@/lib/site'
import { getSpaces } from '@/lib/spaces'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/projetos',
    title: t('projects.instalacoes-por-tipo-de-espaco'),
    description: t('projects.o-que-a-elohim-instala-em'),
  })
}

export default async function ProjectsPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const base = `/${locale}`
  const pt = locale === 'pt'
  const t = await getTexts(locale)
  const [projects, services, lists, spaces] = await Promise.all([getPublishedProjects(), getServices(), getPriceLists(), getSpaces()])

  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('projects.instalacoes-por-tipo-de-espaco')}
        lead={t('projects.uma-casa-uma-loja-e-um')}
      />

      {projects.length > 0 && (
        <section className="section" aria-labelledby="done-h">
          <div className="wrap">
            <div className="head"><h2 id="done-h">{t('projects.obras-da-elohim')}</h2></div>
            <ul className="cards">
              {projects.map((project) => (
                <li className="card" key={project.slug}>
                  {project.images[0] && <div className="card__img"><Image src={project.images[0]} alt="" width={800} height={533} sizes="(min-width: 1000px) 400px, (min-width: 600px) 50vw, 100vw" /></div>}
                  <div className="card__body">
                    <h3><Link href={`${base}/projetos/${project.slug}`}>{project.title[locale]}</Link></h3>
                    <p className="small">{project.location}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {spaces.map((space, index) => {
        const price = lists.flatMap((list) => list.items).find((item) => item.slug === space.priceItem)
        return (
          <section className={`section${index % 2 ? ' mist' : ''}`} id={space.slug} key={space.slug} aria-labelledby={`${space.slug}-h`}>
            <div className="wrap split split--mid">
              <div>
                <h2 id={`${space.slug}-h`}>{space.title[locale]}</h2>
                <p className="lead" style={{ marginTop: 16 }}>{space.text[locale]}</p>
                <ul className="checks checks--2" style={{ marginTop: 28 }}>
                  {space.services.map((slug) => {
                    const service = services.find((item) => item.slug === slug)
                    return service ? <li key={slug}><Link href={`${base}/servicos/${slug}`}>{service.title[locale]}</Link></li> : null
                  })}
                </ul>
                {price && <p style={{ marginTop: 24 }}>{price.name[locale]}: <span className="price nowrap">{price.price[locale]}</span></p>}
                <Link className="link" style={{ marginTop: 8 }} href={`${base}/orcamento?local=${space.type}`} aria-label={`${pt ? 'Pedir orçamento para' : 'Request a quote for'} ${space.title[locale].toLowerCase()}`}>
                  {t('general.pedir-orcamento')} <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              {space.image && <div className="photo"><Image src={space.image} alt={space.title[locale]} width={1200} height={900} sizes="(min-width: 900px) 500px, 100vw" /></div>}
            </div>
          </section>
        )
      })}
      <Close locale={locale} />
    </main>
  )
}
