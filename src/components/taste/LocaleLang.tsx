'use client'

import { useEffect } from 'react'

/** The page language for screen readers and hyphenation; the root layout ships the default. */
export function LocaleLang({ locale }: { locale: string }) {
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  return null
}
