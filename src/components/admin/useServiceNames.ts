'use client'

import { useCallback, useEffect, useState } from 'react'
import { services as builtIn } from '@/lib/content'
import { createBrowserSupabaseClient } from '@/lib/supabase'

const initial = builtIn.map((service) => ({ slug: service.slug, title: service.title.pt }))

/** Service titles for lists and menus: those of the database, or the original ones until it answers. */
export function useServiceNames() {
  const [services, setServices] = useState(initial)
  useEffect(() => {
    let active = true
    createBrowserSupabaseClient().from('services').select('slug,title').order('order').then(({ data }) => {
      if (active && data?.length) setServices(data)
    })
    return () => { active = false }
  }, [])
  const serviceName = useCallback(
    (slug: string) => services.find((service) => service.slug === slug)?.title ?? (slug === 'other' ? 'Outro serviço' : slug),
    [services]
  )
  const options = services.map((service) => ({ value: service.slug, label: service.title }))
  return { options, serviceName }
}
