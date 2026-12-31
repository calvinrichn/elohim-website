'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Facebook, Instagram, Phone, MapPin, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const footerLinks = {
  quick: [
    { href: '/', key: 'nav.home' },
    { href: '/servicos', key: 'nav.services' },
    { href: '/projetos', key: 'nav.projects' },
    { href: '/sobre', key: 'nav.about' },
    { href: '/contacto', key: 'nav.contact' },
  ],
  services: [
    { href: '/servicos/cctv', key: 'services.items.cctv.title' },
    { href: '/servicos/cerca-eletrica', key: 'services.items.electricFence.title' },
    { href: '/servicos/portao-automatico', key: 'services.items.automaticGate.title' },
    { href: '/servicos/alarme', key: 'services.items.alarm.title' },
    { href: '/servicos/eletricidade-residencial', key: 'services.items.residentialElectric.title' },
    { href: '/servicos/energia-solar', key: 'services.items.solar.title' },
  ],
}

export function Footer() {
  const t = useTranslations('footer')
  const common = useTranslations('common')
  const nav = useTranslations('nav')

  return (
    <footer className="bg-primary text-white" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label={`${common('companyName')} - Home`}>
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <svg className="w-5 h-5 text-yellow-300 ml-[-2px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold text-xl">{common('companyName')}</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">{t('description')}</p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="WhatsApp">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('quickLinks')}</h3>
            <nav aria-label="Quick links">
              <ul className="space-y-3">
                {footerLinks.quick.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                      {nav(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('services.title')}</h3>
            <nav aria-label="Services">
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{t('contactInfo')}</h3>
            <address className="not-italic space-y-3 text-gray-300 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-yellow-300 flex-shrink-0" />
                <p>{t('address')}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <a href="tel:+258868787373" className="hover:text-white transition-colors">+258 86 878 7373</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <a href="mailto:info@elohim-security-electric.com" className="hover:text-white transition-colors">info@elohim-security-electric.com</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-300 flex-shrink-0" />
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {common('whatsapp')}
                </a>
              </div>
              <p className="pt-2 border-t border-white/10">{t('hours')}</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {common('companyName')}. {t('rights')}</p>
          <div className="flex gap-6">
            <Link href="/privacidade" className="hover:text-white transition-colors">{t('privacy')}</Link>
            <Link href="/termos" className="hover:text-white transition-colors">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function getWhatsAppUrl(): string {
  const phone = '258868787373'
  const message = encodeURIComponent('Olá Elohim, quero orçamento para...')
  return `https://wa.me/${phone}?text=${message}`
}
