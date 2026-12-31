import { notFound } from 'next/navigation'
import { isValidLocale, locales } from '@/i18n'
import { hanken } from '@/app/fonts'
import { Footer } from '@/components/taste/Footer'
import { Header } from '@/components/taste/Header'
import { QuickContact } from '@/components/taste/QuickContact'
import { SiteProvider } from '@/components/taste/SiteContext'
import { getServices, toOptions } from '@/lib/services'
import { navLinks, propertyTypes, serviceGroups } from '@/lib/content'
import { formWords, lostWords } from '@/lib/form-words'
import { getSettings, getTexts } from '@/lib/site'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

/** Writes <html> here so that its language is right in the served page, in both languages. */
export default async function LocaleLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isValidLocale(locale)) notFound()
  const [all, { phone, whatsapp, name, tagline, logo, logoWithName }, t] = await Promise.all([getServices(), getSettings(), getTexts(locale)])
  const words = <Key extends string>(list: Record<Key, unknown>, prefix: 'types' | 'form' | 'lost') =>
    Object.fromEntries(Object.keys(list).map((key) => [key, t(`${prefix}.${key}`)])) as Record<Key, string>
  const site = {
    brand: { name, tagline, logo, logoWithName },
    phone,
    whatsapp,
    cta: t('general.cta'),
    greeting: t('general.whatsapp'),
    area: t('general.area'),
    nav: ['', '/servicos', ...navLinks.map((item) => item.path)].map((path) => ({ path, label: t(`nav.${path || '/inicio'}`) })),
    groups: serviceGroups.map(({ id }) => ({ id, label: t(`groups.${id}`) })),
    types: words(propertyTypes, 'types'),
    form: words(formWords, 'form'),
    lost: words(lostWords, 'lost'),
  }

  return (
    <html lang={locale === 'pt' ? 'pt-MZ' : 'en'} className={hanken.variable}>
      <body>
        <SiteProvider value={site}>
          <Header locale={locale} services={toOptions(all)} />
          {children}
          <QuickContact locale={locale} />
        </SiteProvider>
        <Footer locale={locale} services={all} />
      </body>
    </html>
  )
}
