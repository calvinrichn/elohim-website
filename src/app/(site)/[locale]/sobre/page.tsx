import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Close } from '@/components/taste/Close'
import { PageHead } from '@/components/taste/PageHead'
import { Photo } from '@/components/taste/Photo'
import type { Lang } from '@/lib/content'
import { areas, commitments } from '@/lib/page-content'
import { pageMetadata } from '@/lib/seo'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/sobre',
    title: t('about.sobre-a-empresa'),
    description: t('about.a-elohim-instala-e-mantem-electricidade'),
  })
}



export default async function AboutPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const t = await getTexts(locale)
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('about.uma-equipa-para-a-electricidade-e')}
        lead={t('about.a-elohim-security-electric-instala-e')}
        media={<Photo name="panel" locale={locale} priority sizes="(min-width: 900px) 500px, 100vw" />}
      />

      {areas.map((area, index) => {
        const label = t(`groups.${area.id}`)
        return (
          <section className={`section${index % 2 ? ' mist' : ''}`} key={area.id} aria-labelledby={`${area.id}-h`}>
            <div className="wrap split">
              <div>
                <h2 id={`${area.id}-h`}>{label}</h2>
                <ul className="checks" style={{ marginTop: 28 }}>
                  {t(`areas.${area.id}`).split('\n').map((item) => <li key={item}><Check size={20} aria-hidden="true" />{item}</li>)}
                </ul>
                <Link className="link" style={{ marginTop: 20 }} href={`/${locale}/servicos#${area.id}`}>{t('about.ver-servicos-e-precos')}<span className="sr">: {label}</span> <ArrowRight size={18} aria-hidden="true" /></Link>
              </div>
              <div className="photo" style={{ '--ratio': '1 / 1' } as React.CSSProperties}><Photo name={area.photo} locale={locale} sizes="(min-width: 900px) 500px, 100vw" /></div>
            </div>
          </section>
        )
      })}

      <section className="section" aria-labelledby="rules-h">
        <div className="wrap split split--wide">
          <div className="head">
            <h2 id="rules-h">{t('about.o-que-pode-exigir-de-nos')}</h2>
            <p className="lead">{t('about.esta-escrito-nos-termos-que-acompanham')}</p>
            <Link className="link" style={{ justifySelf: 'start' }} href={`/${locale}/termos`}>{t('about.ler-os-termos')} <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul className="rows">
            {commitments.map((item, index) => <li key={item.name.pt}><h3>{t(`commitments.${index}.name`)}</h3><p className="small">{t(`commitments.${index}.text`)}</p></li>)}
          </ul>
        </div>
      </section>
      <Close locale={locale} />
    </main>
  )
}
