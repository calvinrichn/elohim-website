'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ErrorNotice, Loading } from '@/components/admin/Notice'
import { PhotoField } from '@/components/admin/PhotoField'
import { VisibleCheckbox } from '@/components/admin/VisibleCheckbox'
import { LogoMark } from '@/components/LogoMark'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { deletePhotos, refreshSite, saveErrorMessage } from '@/lib/admin'
import { company } from '@/lib/content'
import { photos as sitePhotos, type PhotoKey } from '@/lib/photos'
import { createBrowserSupabaseClient } from '@/lib/supabase'

const names = ['company_name', 'tagline', 'legal_name', 'phone', 'whatsapp', 'address', 'address_en', 'hours', 'hours_en', 'facebook_url', 'instagram_url'] as const
type Name = (typeof names)[number]
type Replaced = Partial<Record<PhotoKey, { url: string; alt: string }>>

type Column = 'logo_url' | 'share_image_url'

const inputs: { name: Name; label: string; hint?: string; type?: string }[] = [
  { name: 'company_name', label: 'Nome da empresa', hint: 'Ao lado do logótipo, no Google e no separador do navegador' },
  { name: 'tagline', label: 'Segunda linha do nome (opcional)', hint: 'Exemplo: Security & Electric' },
  { name: 'legal_name', label: 'Nome legal', hint: 'No fundo de todas as páginas. As frases que citam o nome mudam-se em Textos.' },
  { name: 'phone', label: 'Telefone principal', hint: 'Aparece no topo de todas as páginas. Exemplo: +258 84 000 0000', type: 'tel' },
  { name: 'whatsapp', label: 'WhatsApp', hint: 'Com 258 no início. Recebe todas as mensagens do site.', type: 'tel' },
  { name: 'hours', label: 'Horário (opcional)', hint: 'Exemplo: Segunda a sexta, das 8h às 17h. Vazio não aparece.' },
  { name: 'hours_en', label: 'Horário em inglês (opcional)' },
  { name: 'address', label: 'Morada (opcional)', hint: 'Vazia não aparece.' },
  { name: 'address_en', label: 'Morada em inglês (opcional)' },
  { name: 'facebook_url', label: 'Página de Facebook (opcional)', hint: 'O endereço completo, começado por https://', type: 'url' },
  { name: 'instagram_url', label: 'Página de Instagram (opcional)', hint: 'O endereço completo, começado por https://', type: 'url' },
]

function problem(name: Name, value: string): string {
  const text = value.trim()
  const digits = text.replace(/\D/g, '')
  if (name === 'company_name' && !text) return 'Escreva o nome da empresa.'
  if (name === 'phone' && digits.length < 9) return 'Escreva um número com pelo menos 9 algarismos.'
  if (name === 'whatsapp' && !/^\d{11,15}$/.test(digits)) return 'Escreva o número com o código do país, como 258 84 000 0000.'
  if ((name === 'facebook_url' || name === 'instagram_url') && text && !/^https:\/\/\S+\.\S+/.test(text)) return 'Copie o endereço completo, começado por https://.'
  return ''
}

/** Shown while the database has none of its own. */
const originals: Partial<Record<Name, string>> = { company_name: company.name, tagline: company.tagline, legal_name: company.legalName }

export default function AdminSettingsPage() {
  const [values, setValues] = useState<Record<Name, string> | null>(null)
  const [saved, setSaved] = useState<Record<Name, string> | null>(null)
  const [photos, setPhotos] = useState<Replaced>({})
  const [images, setImages] = useState<Record<Column, string | null>>({ logo_url: null, share_image_url: null })
  const [withName, setWithName] = useState(true)
  const [imageError, setImageError] = useState('')
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({})
  const [failed, setFailed] = useState(false)
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    setFailed(false)
    const { data, error } = await createBrowserSupabaseClient().from('site_settings').select('*').maybeSingle()
    if (error) return setFailed(true)
    const read = Object.fromEntries(names.map((name) => [name, data?.[name] ?? originals[name] ?? ''])) as Record<Name, string>
    setValues(read)
    setSaved(read)
    setPhotos(data?.photos ?? {})
    setImages({ logo_url: data?.logo_url ?? null, share_image_url: data?.share_image_url ?? null })
    setWithName(data?.logo_with_name ?? true)
  }, [])
  useEffect(() => { void load() }, [load])

  const write = async (record: Record<string, unknown>): Promise<string | null> => {
    const { data, error } = await createBrowserSupabaseClient().from('site_settings').upsert({ id: 1, ...record }).select('id').single()
    if (error || !data) return saveErrorMessage(error)
    await refreshSite()
    return null
  }

  if (failed) return <ErrorNotice message="Não foi possível ler as definições. Verifique a ligação à internet." onRetry={load} />
  if (!values || !saved) return <Loading label="A ler as definições…" />

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setNotice(null)
    const wrong = Object.fromEntries(names.map((name) => [name, problem(name, values[name])])) as Record<Name, string>
    setErrors(wrong)
    const first = names.find((name) => wrong[name])
    if (first) return document.getElementById(`setting-${first}`)?.focus()
    setBusy(true)
    const failure = await write(Object.fromEntries(names.map((name) => [name, name === 'whatsapp' ? values[name].replace(/\D/g, '') : values[name].trim() || null])))
    setBusy(false)
    if (!failure) setSaved(values)
    setNotice(failure ? { ok: false, text: failure } : { ok: true, text: 'Guardado. O site já mostra os novos dados.' })
  }

  const changeImage = async (column: Column, next: string | null) => {
    const failure = await write({ [column]: next })
    setImageError(failure ?? '')
    if (failure) return
    const previous = images[column]
    setImages((current) => ({ ...current, [column]: next }))
    if (previous) await deletePhotos([previous], 'site-images')
  }

  const changeWithName = async (next: boolean) => {
    setWithName(next)
    const failure = await write({ logo_with_name: next })
    setImageError(failure ?? '')
    if (failure) setWithName(!next)
  }

  const changePhoto = async (key: PhotoKey, next: { url: string; alt: string } | null): Promise<string | null> => {
    const updated = { ...photos }
    if (next) updated[key] = next
    else delete updated[key]
    const failure = await write({ photos: updated })
    if (failure) return failure
    const previous = photos[key]?.url
    setPhotos(updated)
    if (previous && previous !== next?.url) await deletePhotos([previous], 'site-images')
    return null
  }

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Definições</h1>
          <p className="mt-2 text-gray-600">Nome, logótipo, contactos, horário e redes sociais.</p>
        </div>
        <div className="grid gap-x-6 gap-y-5 rounded-xl border bg-white p-5 sm:p-6 md:grid-cols-2">
          {inputs.map((input) => (
            <Input
              key={input.name}
              id={`setting-${input.name}`}
              label={input.label}
              helperText={input.hint}
              type={input.type ?? 'text'}
              maxLength={200}
              value={values[input.name]}
              error={errors[input.name] || undefined}
              onChange={(event) => {
                setValues({ ...values, [input.name]: event.target.value })
                setNotice(null)
                if (errors[input.name]) setErrors({ ...errors, [input.name]: problem(input.name, event.target.value) })
              }}
            />
          ))}
        </div>
        {notice && (notice.ok ? <p role="status" className="font-medium text-green-800">{notice.text}</p> : <ErrorNotice message={notice.text} />)}
        <Button type="submit" loading={busy} disabled={names.every((name) => values[name] === saved[name])}>Guardar definições</Button>
      </form>

      <section aria-labelledby="logo-title" className="space-y-6">
        <div>
          <h2 id="logo-title" className="text-2xl font-bold tracking-tight">Logótipo e imagem de partilha</h2>
          <p className="mt-2 max-w-prose text-gray-600">Ficam no site assim que forem enviados.</p>
        </div>
        <div className="grid gap-6 rounded-xl border bg-white p-5 sm:p-6 md:grid-cols-2">
          <div className="space-y-4">
            {!images.logo_url && <p className="flex items-center gap-3 text-sm text-gray-600"><LogoMark size={44} />O site usa este símbolo até enviar o seu.</p>}
            <PhotoField logo label="Logótipo" hint="PNG com fundo transparente, de preferência deitado" bucket="site-images" photos={images.logo_url ? [images.logo_url] : []} max={1} onBusy={setSending} onChange={(sent) => void changeImage('logo_url', sent[0] ?? null)} />
            {images.logo_url && <VisibleCheckbox label="Mostrar o nome ao lado do logótipo" hint="Desmarque se o seu logótipo já tiver o nome." checked={withName} disabled={sending} onChange={(event) => void changeWithName(event.target.checked)} />}
          </div>
          <PhotoField label="Imagem de partilha" hint="Aparece quando alguém envia o site no WhatsApp ou no Facebook. 1200 × 630 é o ideal." bucket="site-images" photos={images.share_image_url ? [images.share_image_url] : []} max={1} onBusy={setSending} onChange={(sent) => void changeImage('share_image_url', sent[0] ?? null)} />
        </div>
        {imageError && <ErrorNotice message={imageError} />}
      </section>

      <section aria-labelledby="photos-title" className="space-y-6">
        <div>
          <h2 id="photos-title" className="text-2xl font-bold tracking-tight">Fotografias do site</h2>
          <p className="mt-2 max-w-prose text-gray-600">Troque-as pelas suas. As de produtos, serviços e obras mudam-se na página de cada um.</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-2">
          {(Object.keys(sitePhotos) as PhotoKey[]).map((key) => <SitePhoto key={key} name={key} replaced={photos[key]} onChange={(next) => changePhoto(key, next)} />)}
        </ul>
      </section>
    </div>
  )
}

function SitePhoto({ name, replaced, onChange }: { name: PhotoKey; replaced?: { url: string; alt: string }; onChange: (next: { url: string; alt: string } | null) => Promise<string | null> }) {
  const original = sitePhotos[name]
  const description = replaced ? replaced.alt : original.alt.pt
  const [alt, setAlt] = useState(description)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const save = async (next: { url: string; alt: string } | null) => {
    setBusy(true)
    setError((await onChange(next)) ?? '')
    setBusy(false)
  }
  return (
    <li className="space-y-3 rounded-xl border bg-white p-4">
      <div className="flex gap-4">
        <Image src={replaced?.url || original.src} alt="" width={128} height={96} unoptimized={Boolean(replaced?.url)} className="h-24 w-32 flex-shrink-0 rounded-lg object-cover" />
        <p className="min-w-0 text-sm">{description || 'Fotografia sua, sem descrição.'}</p>
      </div>
      <Input id={`alt-${name}`} label="O que se vê na fotografia" helperText="Lido em voz alta a quem não vê a imagem" maxLength={160} value={alt} onChange={(event) => setAlt(event.target.value)} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" loading={busy} disabled={alt.trim() === description || (!alt.trim() && !replaced?.url)} onClick={() => save({ url: replaced?.url ?? '', alt: alt.trim() })}>Guardar descrição</Button>
        {replaced && <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => { setAlt(original.alt.pt); void save(null) }}>Repor a original</Button>}
      </div>
      {!replaced?.url && <PhotoField label="Trocar por uma sua" hint="JPG, PNG ou WebP" bucket="site-images" photos={[]} max={1} onBusy={setBusy} onChange={(sent) => { if (sent[0]) { setAlt(''); void save({ url: sent[0], alt: '' }) } }} />}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </li>
  )
}
