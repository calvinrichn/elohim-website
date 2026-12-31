import { getWhatsAppUrl } from '@/lib/utils'
import type { Lang } from '@/lib/content'

export function WhatsAppFloat({ locale }: { locale: Lang }) {
  const message =
    locale === 'pt'
      ? 'Olá Elohim, quero orçamento para...'
      : 'Hello Elohim, I would like a quote for...'

  return (
    <a
      className="wa-float"
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === 'pt' ? 'Falar no WhatsApp' : 'Talk on WhatsApp'}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 4.99L2 22l5.17-1.35a9.93 9.93 0 0 0 4.87 1.24h.01c5.5 0 9.96-4.46 9.96-9.96A9.9 9.9 0 0 0 19.1 4.9 9.9 9.9 0 0 0 12.04 2Zm0 1.83c2.15 0 4.17.84 5.69 2.36a8 8 0 0 1 2.36 5.69c0 4.42-3.6 8.02-8.03 8.02a8 8 0 0 1-4.08-1.12l-.29-.17-3.07.8.82-3-.19-.31a7.96 7.96 0 0 1-1.22-4.25c0-4.42 3.6-8.02 8.01-8.02Zm-2.3 4.2c-.15 0-.4.06-.6.29-.21.22-.8.78-.8 1.9 0 1.12.82 2.2.93 2.35.11.15 1.6 2.45 3.88 3.44.54.23.96.37 1.29.47.54.17 1.04.15 1.43.09.44-.06 1.34-.55 1.53-1.08.19-.53.19-.98.13-1.08-.06-.1-.21-.15-.43-.27-.22-.11-1.34-.66-1.55-.73-.21-.08-.36-.11-.51.11-.15.22-.58.73-.71.88-.13.15-.26.17-.48.06-.22-.11-.95-.35-1.8-1.12-.67-.59-1.11-1.32-1.24-1.54-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.4.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.4-.06-.11-.5-1.23-.7-1.68-.18-.44-.37-.38-.5-.39h-.43Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
