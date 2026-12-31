import type { SupabaseClient } from '@supabase/supabase-js'
import { createBrowserClient } from '@supabase/ssr'
import { requireSupabaseConfig } from './supabase-config'

let browserClient: SupabaseClient | undefined

/** Browser client using cookie-based session storage, so that the middleware can verify the session. */
export function createBrowserSupabaseClient() {
  if (!browserClient) {
    const { url, key } = requireSupabaseConfig()
    browserClient = createBrowserClient(url, key)
  }
  return browserClient
}
