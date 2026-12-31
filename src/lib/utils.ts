import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('258')) {
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`
  }
  return phone
}

export function getWhatsAppUrl(message?: string, number?: string): string {
  const phone = number || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '258868787373'
  const defaultMsg = process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || 'Olá Elohim, quero orçamento para...'
  const text = encodeURIComponent(message || defaultMsg)
  return `https://wa.me/${phone}?text=${text}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
