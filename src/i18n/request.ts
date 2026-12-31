import { getRequestConfig } from 'next-intl/server'
import { locales, type Locale } from './i18n'

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming locale is valid
  if (!locales.includes(locale as Locale)) {
    return {
      locale: 'pt',
      messages: (await import('../../messages/pt.json')).default,
    }
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  }
})
