import type { Metadata } from 'next'
import { LegalText } from '@/components/taste/LegalText'
import { PageHead } from '@/components/taste/PageHead'
import { Close } from '@/components/taste/Close'
import type { Lang } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { getTexts } from '@/lib/site'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/termos',
    title: t('terms.termos-e-condicoes-gerais'),
    description: t('terms.condicoes-de-orcamento-materiais-pagamento-prazos'),
  })
}

export default async function TermsPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const t = await getTexts(locale)
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('terms.termos-e-condicoes-gerais')}
        lead={t('terms.aplicam-se-a-todos-os-servicos')}
      />
      <section className="section">
        <div className="wrap prose-list">
          <LegalText page="terms" locale={locale} />
        </div>
      </section>
      <Close locale={locale} />
    </main>
  )
}
