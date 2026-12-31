'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { BrandInfo } from './Brand'
import type { FormWord, LostWord } from '@/lib/form-words'

type Site = {
  brand: BrandInfo
  phone: string
  whatsapp: string
  cta: string
  greeting: string
  area: string
  nav: { path: string; label: string }[]
  groups: { id: string; label: string }[]
  types: Record<string, string>
  form: Record<FormWord, string>
  lost: Record<LostWord, string>
}
const SiteContext = createContext<Site | null>(null)

/** The numbers and words set in the admin area, for the components that run in the browser. */
export function SiteProvider({ value, children }: { value: Site; children: ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite(): Site {
  const site = useContext(SiteContext)
  if (!site) throw new Error('useSite needs SiteProvider')
  return site
}
