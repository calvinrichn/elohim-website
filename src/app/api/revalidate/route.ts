import { createServerClient } from '@supabase/ssr'
import { revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseConfig } from '@/lib/supabase-config'
import { SITE_CONTENT_TAG } from '@/lib/supabase-server'

/** Called by the admin area after saving, so that the public pages show the change at once instead of within five minutes. */
export async function POST(request: NextRequest) {
  if (!supabaseConfig) return NextResponse.json({ error: 'Supabase não configurado.' }, { status: 503 })

  const supabase = createServerClient(supabaseConfig.url, supabaseConfig.key, {
    cookies: { getAll: () => request.cookies.getAll(), setAll: () => {} },
  })
  const { data: isAdmin } = await supabase.rpc('is_admin')
  if (isAdmin !== true) return NextResponse.json({ error: 'Sem permissão.' }, { status: 403 })

  revalidateTag(SITE_CONTENT_TAG)
  return NextResponse.json({ success: true })
}
