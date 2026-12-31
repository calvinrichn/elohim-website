import type { Metadata } from 'next'
import { LegalText } from '@/components/taste/LegalText'
import { PageHead } from '@/components/taste/PageHead'
import type { Lang } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/privacidade',
    title: t('general.privacidade'),
    description: t('privacy.que-dados-o-formulario-de-orcamento'),
  })
}

export default async function PrivacyPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const t = await getTexts(locale)
  return (
    <main id="top">
      <PageHead locale={locale} title={t('general.privacidade')} lead={t('privacy.o-que-acontece-aos-dados-que')} />
      <section className="section">
        <div className="wrap prose-list">
          <LegalText page="privacy" locale={locale} />
        </div>
      </section>
    </main>
  )
}
