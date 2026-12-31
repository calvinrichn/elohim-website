import Link from 'next/link'
import type { Lang } from '@/lib/content'
import { WhatsAppLink } from './WhatsAppLink'
import { getTexts } from '@/lib/site'

/** Closing band of the inner pages that have no form of their own. */
export async function Close({ locale }: { locale: Lang }) {
  const t = await getTexts(locale)
  return (
    <section className="section night close" aria-labelledby="close-h">
      <div className="wrap">
        <div>
          <h2 id="close-h">{t('close.diga-nos-o-que-quer-instalar')}</h2>
          <p className="lead">{t('close.indique-o-bairro-o-tipo-de')}</p>
        </div>
        <div className="btns">
          <Link className="btn btn--primary" href={`/${locale}/orcamento`}>{t('general.cta')}</Link>
          <WhatsAppLink className="btn btn--line" locale={locale}>
            {t('general.escrever-no-whatsapp')}
          </WhatsAppLink>
        </div>
      </div>
    </section>
  )
}
