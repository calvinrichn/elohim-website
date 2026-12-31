const url = process.env.NEXT_PUBLIC_SUPABASE_URL
// New projects have a publishable key (sb_publishable_...); older ones an anon key. Both work.
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

/** Null until real values replace the examples of .env.example. The site works without it; the admin area explains what is missing. */
export const supabaseConfig = url && key && !url.includes('SEU-PROJECTO') && !key.includes('SUA_CHAVE') ? { url, key } : null

export function requireSupabaseConfig() {
  if (!supabaseConfig) {
    throw new Error('Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY no ambiente.')
  }
  return supabaseConfig
}
