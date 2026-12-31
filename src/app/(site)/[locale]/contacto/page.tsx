import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { PageHead } from '@/components/taste/PageHead'
import { Photo } from '@/components/taste/Photo'
import { telHref, type Lang } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { getContacts, getSettings, getTexts } from '@/lib/site'
import { WhatsAppLink } from '@/components/taste/WhatsAppLink'

export async function generateMetadata({ params }: { params: { locale: Lang } }): Promise<Metadata> {
  const t = await getTexts(params.locale)
  return pageMetadata({
    locale: params.locale,
    path: '/contacto',
    title: t('contact.contactos-em-matola-e-maputo'),
    description: t('contact.telefones-whatsapp-e-email-da-elohim'),
  })
}

export default async function ContactPage({ params }: { params: { locale: Lang } }) {
  const { locale } = params
  const t = await getTexts(locale)
  const [contacts, settings] = await Promise.all([getContacts(), getSettings()])
  return (
    <main id="top">
      <PageHead
        locale={locale}
        title={t('general.contactos')}
        lead={t('contact.fale-connosco-por-whatsapp-telefone-ou')}
      >
        <WhatsAppLink className="btn btn--primary" locale={locale} message={t('contact.whatsapp')}>{t('general.escrever-no-whatsapp')}</WhatsAppLink>
        <Link className="btn btn--line" href={`/${locale}/orcamento`}>{t('general.cta')}</Link>
      </PageHead>

      <section className="section" aria-labelledby="people-h">
        <div className="wrap">
          <div className="head"><h2 id="people-h">{t('contact.telefones-e-email')}</h2></div>
          <ul className="people">
            {contacts.map((person) => (
              <li key={person.name}>
                <h3>{person.name}</h3>
                {person.phones.map((phone) => <a key={phone} href={telHref(phone)}><Phone size={18} aria-hidden="true" />{phone}</a>)}
                {person.email && <a href={`mailto:${person.email}`}><Mail size={18} aria-hidden="true" />{person.email}</a>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section mist" aria-labelledby="zone-h">
        <div className="wrap split split--wide">
          <div className="head">
            <h2 id="zone-h">{t('contact.matola-maputo-e-arredores')}</h2>
            <p className="lead">{t('contact.o-trabalho-e-feito-no-local')}</p>
            {settings.address && <p><strong>{t('contact.morada')}:</strong> {settings.address[locale]}</p>}
            {settings.hours && <p><strong>{t('contact.horario')}:</strong> {settings.hours[locale]}</p>}
          </div>
          <div className="photo"><Photo name="maputo" locale={locale} sizes="(min-width: 900px) 620px, 100vw" /></div>
        </div>
      </section>
    </main>
  )
}
