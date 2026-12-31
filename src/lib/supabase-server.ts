import { createClient } from '@supabase/supabase-js'
import type { Localised } from './content'
import { requireSupabaseConfig, supabaseConfig } from './supabase-config'

const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }

/**
 * Public/anonymous server client. The endpoint is governed by database RLS and must never
 * use a service_role key for public form submissions.
 */
export function createAnonymousSupabaseClient() {
  const { url, key } = requireSupabaseConfig()
  return createClient(url, key, { auth })
}

/** Cache tag of everything the public pages read. /api/revalidate clears it after a change in the admin area. */
export const SITE_CONTENT_TAG = 'site-content'

type PublicTable = 'services' | 'projects' | 'products' | 'price_sections' | 'price_items' | 'faqs' | 'testimonials' | 'contacts' | 'legal_sections' | 'slides' | 'spaces' | 'site_settings'

/**
 * Reads published rows for the public pages, cached for five minutes.
 * Returns null when the database is not configured or does not answer, so that the pages can still be shown.
 */
export async function readPublished<Row>(table: PublicTable, columns: string): Promise<Row[] | null> {
  if (!supabaseConfig) return null
  const client = createClient(supabaseConfig.url, supabaseConfig.key, {
    auth,
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, signal: AbortSignal.timeout(5000), next: { revalidate: 300, tags: [SITE_CONTENT_TAG] } }),
    },
  })
  const { data, error } = await client.from(table).select(columns).order(table === 'site_settings' ? 'id' : 'order').limit(500)
  if (error) {
    console.error(`Could not read ${table}:`, error.code || error.message)
    return null
  }
  return data as Row[]
}

/** English falls back to Portuguese. */
export const localised = (pt: string, en: string | null): Localised => ({ pt, en: en?.trim() || pt })

/** 21.000 MZN is written 21,000 MZN in English. */
export const englishPrice = (price: string) => price.replace(/(\d)\.(?=\d{3})/g, '$1,').replace(/^Desde /i, 'From ')

/** next/image only accepts the hosts of next.config.js; any other address is left out instead of breaking the page. */
export function usableImage(address: string | null | undefined): string | null {
  if (!address) return null
  if (address.startsWith('/') && !address.startsWith('//')) return address
  try {
    const { protocol, host, hostname } = new URL(address)
    if (supabaseConfig && host === new URL(supabaseConfig.url).host) return address
    return protocol === 'https:' && (hostname.endsWith('.supabase.co') || hostname === 'images.unsplash.com') ? address : null
  } catch {
    return null
  }
}
