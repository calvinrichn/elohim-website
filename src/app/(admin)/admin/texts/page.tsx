'use client'

import { useCallback, useEffect, useState } from 'react'
import { ErrorNotice, Loading } from '@/components/admin/Notice'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { refreshSite, saveErrorMessage } from '@/lib/admin'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import { textPages, texts } from '@/lib/texts'

type Lang = 'pt' | 'en'
type Changed = Record<string, Partial<Record<Lang, string>>>

const rowsFor = (text: string) => Math.max(1, text.split('\n').length, Math.ceil(text.length / 48))

export default function AdminTextsPage() {
  const [stored, setStored] = useState<Changed | null>(null)
  const [failed, setFailed] = useState(false)
  const [pageId, setPageId] = useState(textPages[0].id)
  const [draft, setDraft] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)

  const load = useCallback(async () => {
    setFailed(false)
    const { data, error } = await createBrowserSupabaseClient().from('site_settings').select('texts').maybeSingle()
    if (error) setFailed(true)
    else setStored(data?.texts ?? {})
  }, [])
  useEffect(() => { void load() }, [load])

  const dirty = Object.keys(draft).length > 0
  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    // Links of the panel change page without reloading, so the browser does not ask by itself.
    const ask = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href]')
      if (!link || link.getAttribute('target') === '_blank' || confirm('Sair sem guardar os textos?')) return
      event.preventDefault()
      event.stopPropagation()
    }
    window.addEventListener('beforeunload', warn)
    document.addEventListener('click', ask, true)
    return () => {
      window.removeEventListener('beforeunload', warn)
      document.removeEventListener('click', ask, true)
    }
  }, [dirty])

  if (failed) return <ErrorNotice message="Não foi possível ler os textos. Verifique a ligação à internet." onRetry={load} />
  if (!stored) return <Loading label="A ler os textos…" />

  const page = textPages.find((item) => item.id === pageId)!
  const current = (key: string, lang: Lang) => stored[key]?.[lang] ?? texts[key][lang]
  const change = (key: string, lang: Lang, value: string) => {
    setNotice(null)
    setDraft((before) => {
      const next = { ...before, [`${lang}:${key}`]: value }
      if (value === current(key, lang)) delete next[`${lang}:${key}`]
      return next
    })
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setNotice(null)
    const client = createBrowserSupabaseClient()
    // Read again first, so that a change saved meanwhile on another device is kept.
    const latest = await client.from('site_settings').select('texts').maybeSingle()
    const next: Changed = { ...(latest.data?.texts ?? stored) }
    for (const [id, value] of Object.entries(draft)) {
      const lang = id.slice(0, 2) as Lang
      const key = id.slice(3)
      const entry = { ...next[key] }
      const text = value.trim()
      if (!text || text === texts[key][lang]) delete entry[lang]
      else entry[lang] = text
      if (Object.keys(entry).length) next[key] = entry
      else delete next[key]
    }
    const { data, error } = latest.error ? { data: null, error: latest.error } : await client.from('site_settings').upsert({ id: 1, texts: next }).select('id').single()
    if (error || !data) setNotice({ ok: false, text: saveErrorMessage(error) })
    else {
      await refreshSite()
      setStored(next)
      setDraft({})
      setNotice({ ok: true, text: 'Guardado. O site já mostra os novos textos.' })
    }
    setBusy(false)
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Textos</h1>
        <p className="mt-2 max-w-prose text-gray-600">Os títulos, as frases e os botões de cada página. Um campo vazio volta ao texto original.</p>
      </div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-full sm:w-80">
          <Select id="text-page" label="Página" options={textPages.map((item) => ({ value: item.id, label: item.title }))} value={pageId} onChange={(event) => setPageId(event.target.value)} />
        </div>
        {page.path && <p><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={page.path} target="_blank" rel="noopener noreferrer">Ver a página no site</a></p>}
      </div>

      <ul className="divide-y rounded-xl border bg-white">
        {page.keys.map((key) => (
          <li key={key}>
            <fieldset className="grid gap-4 p-4 sm:p-5 lg:grid-cols-2">
              <legend className="float-left w-full font-medium lg:col-span-2">{texts[key].label}</legend>
              {(['pt', 'en'] as const).map((lang) => {
                const value = draft[`${lang}:${key}`] ?? current(key, lang)
                return (
                  <Textarea
                    key={lang}
                    id={`${lang}:${key}`}
                    label={lang === 'pt' ? 'Português' : 'Inglês'}
                    lang={lang}
                    rows={rowsFor(value)}
                    className="min-h-12"
                    maxLength={1500}
                    placeholder={texts[key][lang]}
                    value={value}
                    onChange={(event) => change(key, lang, event.target.value)}
                  />
                )
              })}
            </fieldset>
          </li>
        ))}
      </ul>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-4 border-t bg-white px-4 py-3 sm:mx-0 sm:rounded-xl sm:border">
        <Button type="submit" loading={busy} disabled={!dirty}>Guardar textos</Button>
        <div aria-live="polite">
          {dirty && !notice && <p className="text-sm text-gray-700">{Object.keys(draft).length === 1 ? '1 texto por guardar' : `${Object.keys(draft).length} textos por guardar`}</p>}
          {notice && <p className={notice.ok ? 'font-medium text-green-800' : 'text-red-700'}>{notice.text}</p>}
        </div>
      </div>
    </form>
  )
}
