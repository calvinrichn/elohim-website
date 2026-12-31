'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { Menu, X, Shield, Zap } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navigation = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/servicos', labelKey: 'nav.services' },
  { href: '/projetos', labelKey: 'nav.projects' },
  { href: '/sobre', labelKey: 'nav.about' },
  { href: '/contacto', labelKey: 'nav.contact' },
  { href: '/orcamento', labelKey: 'nav.quote', highlight: true },
]

export function Header() {
  const pathname = usePathname()
  const t = useTranslations('common')
  const navT = useTranslations('nav')
  const locale = useLocale()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2" aria-label={`${t('companyName')} - Home`}>
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white">
              <Shield className="w-5 h-5" />
              <Zap className="w-5 h-5 ml-[-2px]" />
            </div>
            <span className="font-bold text-xl text-primary hidden sm:block">
              {t('companyName')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navigation.map((item) => {
              const isActive = pathname === `/${locale}${item.href}` || 
                (item.href !== '/' && pathname.startsWith(`/${locale}${item.href}`))
              return (
                <Link
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    'text-sm font-medium transition-colors',
                    isActive
                      ? 'text-primary'
                      : 'text-gray-600 hover:text-primary',
                    item.highlight && 'hidden'
                  )}
                >
                  {navT(item.labelKey)}
                </Link>
              )
            })}
            <Link
              href={`/${locale}/orcamento`}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-light transition-colors"
            >
              {t('requestQuote')}
            </Link>
          </div>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <select
              value={locale}
              onChange={(e) => {
                const newLocale = e.target.value as 'pt' | 'en'
                const path = pathname.replace(`/${locale}`, `/${newLocale}`)
                window.location.href = path
              }}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Select language"
            >
              <option value="pt">🇲🇿 PT</option>
              <option value="en">🇺🇸 EN</option>
            </select>

            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-100 animate-slide-down">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    'px-3 py-2.5 text-base font-medium rounded-lg transition-colors',
                    item.highlight
                      ? 'text-white bg-primary'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {navT(item.labelKey)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
