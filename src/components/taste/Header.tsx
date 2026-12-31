'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react'
import { telHref, type Lang } from '@/lib/content'
import type { ServiceOption } from '@/lib/services'
import { getWhatsAppUrl } from '@/lib/utils'
import { Brand } from './Brand'
import { useSite } from './SiteContext'

export function Header({ locale, services }: { locale: Lang; services: ServiceOption[] }) {
  const pathname = usePathname() || `/${locale}`
  const site = useSite()
  const [home, servicesLink, ...links] = site.nav
  const [servicesOpen, setServicesOpen] = useState(false)
  const sheetRef = useRef<HTMLDialogElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const hoverTimer = useRef<number>()
  const base = `/${locale}`
  const pt = locale === 'pt'
  const otherLocale: Lang = pt ? 'en' : 'pt'
  // The other language opens the same page, not the home page.
  const otherHref = pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${otherLocale}`)
  const otherLabel = pt ? 'English' : 'Português'
  const current = (path: string) =>
    pathname === `${base}${path}` || (path && pathname.startsWith(`${base}${path}/`)) ? ('page' as const) : undefined

  const closeSheet = () => sheetRef.current?.close()

  useEffect(() => {
    setServicesOpen(false)
    sheetRef.current?.close()
  }, [pathname])

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  useEffect(() => {
    if (!servicesOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setServicesOpen(false)
      if (groupRef.current?.contains(document.activeElement)) toggleRef.current?.focus()
    }
    const onPointer = (event: PointerEvent) => {
      if (!groupRef.current?.contains(event.target as Node)) setServicesOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [servicesOpen])

  // Mouse only: a short delay keeps the panel from flashing when the pointer just passes over.
  const hover = (open: boolean) => (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setServicesOpen(open), open ? 120 : 220)
  }

  const whatsapp = getWhatsAppUrl(site.greeting, site.whatsapp)

  return (
    <>
      <a className="skip" href="#top">{pt ? 'Saltar para o conteúdo' : 'Skip to content'}</a>

      <div className="topbar" role="region" aria-label={pt ? 'Contactos rápidos' : 'Quick contacts'}>
        <div className="wrap">
          <p><MapPin size={16} aria-hidden="true" />{site.area}</p>
          <ul>
            <li><a href={telHref(site.phone)}><Phone size={15} aria-hidden="true" />{site.phone}</a></li>
            <li className="is-wide"><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <header className="header">
        <div className="wrap">
          <Brand locale={locale} brand={site.brand} />

          <nav className="nav" aria-label={pt ? 'Navegação principal' : 'Main navigation'}>
            <Link className="nav__link" href={base} aria-current={current('')}>{home.label}</Link>
            <div
              className="nav__group"
              ref={groupRef}
              onPointerEnter={hover(true)}
              onPointerLeave={hover(false)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServicesOpen(false)
              }}
            >
              <Link className="nav__link" href={`${base}/servicos`} aria-current={current('/servicos')}>
                {servicesLink.label}
              </Link>
              <button
                ref={toggleRef}
                type="button"
                className="nav__toggle"
                aria-expanded={servicesOpen}
                aria-controls="services-panel"
                aria-label={pt ? 'Lista de serviços' : 'List of services'}
                onClick={() => setServicesOpen((open) => !open)}
              >
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              <div className="nav__panel" id="services-panel" hidden={!servicesOpen}>
                {site.groups.map((group) => (
                  <div key={group.id}>
                    <h2>{group.label}</h2>
                    <ul>
                      {services.filter((service) => service.category === group.id).map((service) => (
                        <li key={service.slug}>
                          <Link href={`${base}/servicos/${service.slug}`} onClick={() => setServicesOpen(false)}>{service.title[locale]}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            {links.map((item) => (
              <Link className="nav__link" key={item.path} href={`${base}${item.path}`} aria-current={current(item.path)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link className="lang" href={otherHref} lang={otherLocale} hrefLang={otherLocale}>{otherLabel}</Link>
          <Link className="btn btn--primary" href={`${base}/orcamento`}>{site.cta}</Link>
          <button type="button" className="menu-btn" aria-haspopup="dialog" aria-label={pt ? 'Abrir menu' : 'Open menu'} onClick={() => sheetRef.current?.showModal()}>
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* A native dialog: the browser keeps the focus inside, closes it on Escape and returns the focus to the button. */}
      <dialog className="sheet" ref={sheetRef} aria-label={pt ? 'Menu' : 'Menu'}>
        <div className="sheet__top">
          <Brand locale={locale} brand={site.brand} onClick={closeSheet} />
          <button type="button" className="menu-btn" aria-label={pt ? 'Fechar menu' : 'Close menu'} onClick={closeSheet}>
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={pt ? 'Menu do telemóvel' : 'Phone menu'}>
          {site.nav.map((item) => (
            <Link key={item.path} href={`${base}${item.path}`} aria-current={current(item.path)} onClick={closeSheet}>
              {item.label} <ArrowRight size={20} aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="sheet__foot">
          <Link className="lang" href={otherHref} lang={otherLocale} hrefLang={otherLocale} onClick={closeSheet}>{otherLabel}</Link>
          <Link className="btn btn--primary" href={`${base}/orcamento`} onClick={closeSheet}>{site.cta}</Link>
          <a className="btn btn--line" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a className="btn btn--line" href={telHref(site.phone)}><Phone size={18} aria-hidden="true" />{site.phone}</a>
        </div>
      </dialog>
    </>
  )
}
