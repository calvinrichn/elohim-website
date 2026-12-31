import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { navLinks, telHref, type Lang } from '@/lib/content'
import type { SiteService } from '@/lib/services'
import { getContacts, getSettings, getTexts } from '@/lib/site'
import { Brand } from './Brand'

export async function Footer({ locale, services }: { locale: Lang; services: SiteService[] }) {
  const base = `/${locale}`
  const t = await getTexts(locale)
  const main = services.filter((service) => service.onHome)
  const [contacts, settings] = await Promise.all([getContacts(), getSettings()])
  const social = [{ label: 'Facebook', url: settings.facebook }, { label: 'Instagram', url: settings.instagram }].filter((item) => item.url)

  return (
    <footer className="footer">
      <div className="wrap footer__main">
        <div className="footer__brand">
          <Brand locale={locale} brand={settings} />
          <p className="footer__lede">
            {t('footer.instalacao-e-manutencao-de-seguranca-electronica')}
          </p>
        </div>
        <div>
          <h2>{t('general.servicos')}</h2>
          <ul>
            {(main.length ? main : services.slice(0, 6)).map((service) => (
              <li key={service.slug}><Link href={`${base}/servicos/${service.slug}`}>{service.title[locale]}</Link></li>
            ))}
            <li><Link href={`${base}/servicos`}>{t('footer.todos-os-servicos')}</Link></li>
          </ul>
        </div>
        <div>
          <h2>{t('footer.empresa')}</h2>
          <ul>
            <li><Link href={base}>{t('nav./inicio')}</Link></li>
            {navLinks.map((item) => <li key={item.path}><Link href={`${base}${item.path}`}>{t(`nav.${item.path}`)}</Link></li>)}
            {social.map((item) => <li key={item.label}><a href={item.url!} target="_blank" rel="noopener noreferrer">{item.label}</a></li>)}
          </ul>
        </div>
        <div className="footer__contacts">
          <h2>{t('general.contactos')}</h2>
          <ul>
            {contacts.flatMap((person) => person.phones).map((phone) => (
              <li key={phone}><a href={telHref(phone)}><Phone size={17} aria-hidden="true" />{phone}</a></li>
            ))}
            {contacts.map((person) => person.email && (
              <li key={person.email}><a href={`mailto:${person.email}`}><Mail size={17} aria-hidden="true" />{person.email}</a></li>
            ))}
            {settings.address && <li><span><MapPin size={17} aria-hidden="true" />{settings.address[locale]}</span></li>}
            {settings.hours && <li><span><Clock size={17} aria-hidden="true" />{settings.hours[locale]}</span></li>}
          </ul>
        </div>
      </div>
      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} {settings.legalName}</span>
        <Link href={`${base}/termos`}>{t('footer.termos-e-condicoes')}</Link>
        <Link href={`${base}/privacidade`}>{t('general.privacidade')}</Link>
      </div>
    </footer>
  )
}
