import type { ReactNode } from 'react'
import type { Lang } from '@/lib/content'
import { getSettings, getTexts } from '@/lib/site'
import { getWhatsAppUrl } from '@/lib/utils'

export async function WhatsAppLink({ locale, message, className, children }: { locale: Lang; message?: string; className?: string; children: ReactNode }) {
  const [{ whatsapp }, t] = await Promise.all([getSettings(), getTexts(locale)])
  return <a className={className} href={getWhatsAppUrl(message ?? t('general.whatsapp'), whatsapp)} target="_blank" rel="noopener noreferrer">{children}</a>
}
