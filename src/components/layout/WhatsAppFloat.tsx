'use client'

import { useTranslations } from 'next-intl'
import { Phone, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { getWhatsAppUrl } from '@/lib/utils'

export function WhatsAppFloat() {
  const t = useTranslations('common')
  const [isExpanded, setIsExpanded] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    let lastScrollY = window.scrollY
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      lastScrollY = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50" role="region" aria-label="WhatsApp contact">
      {/* Expanded Options */}
      <div
        className={cn(
          'absolute bottom-16 right-0 flex flex-col-reverse gap-3 opacity-0 pointer-events-none transition-all duration-200',
          isExpanded && 'opacity-100 pointer-events-auto translate-y-2'
        )}
        role="menu"
      >
        <a
          href={getWhatsAppUrl('Olá Elohim, quero orçamento para CCTV / CFTV')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">CCTV / CFTV</span>
        </a>
        <a
          href={getWhatsAppUrl('Olá Elohim, quero orçamento para Cerca Elétrica')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Cerca Elétrica</span>
        </a>
        <a
          href={getWhatsAppUrl('Olá Elohim, quero orçamento para Portão Automático')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Portão Automático</span>
        </a>
        <a
          href={getWhatsAppUrl('Olá Elohim, quero orçamento para Alarme')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Alarme</span>
        </a>
        <a
          href={getWhatsAppUrl('Olá Elohim, quero orçamento para Eletricidade')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Eletricidade</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-shadow min-w-[220px]"
          role="menuitem"
        >
          <span className="w-10 h-10 rounded-full bg-gray-500 flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </span>
          <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Outro Serviço</span>
        </a>
      </div>

      {/* Main Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          'relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg',
          'hover:shadow-xl hover:scale-105 transition-all duration-200',
          'focus:outline-none focus:ring-4 focus:ring-green-500/30'
        )}
        aria-expanded={isExpanded}
        aria-haspopup="true"
        aria-label={isExpanded ? 'Fechar opções WhatsApp' : 'Abrir opções WhatsApp'}
      >
        {isExpanded ? (
          <X className="w-6 h-6" />
        ) : (
          <Phone className="w-7 h-7" />
        )}
      </button>

      {/* Tooltip */}
      <div className="absolute bottom-16 right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-lg whitespace-nowrap opacity-0 pointer-events-none transition-opacity group-hover:opacity-100">
        {t('whatsapp')}
      </div>
    </div>
  )
}
