'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronRight, Plus } from 'lucide-react'
import type { PhotoBucket } from '@/lib/admin'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { slugify } from '@/lib/utils'
import { ErrorNotice, Loading } from './Notice'
import { PhotoField } from './PhotoField'
import { RecordForm } from './RecordForm'
import { VisibleCheckbox } from './VisibleCheckbox'
import { useRecords, type Table } from './useRecords'

export type Row = { id: string; order: number } & Record<string, unknown>
export type Option = { value: string; label: string }
export type Field = {
  name: string
  label: string
  hint?: string
  /** "lines" is a list, one item per line; "checks" is a list chosen from the options. */
  kind?: 'text' | 'textarea' | 'lines' | 'select' | 'checks'
  options?: Option[]
  /** The message shown when it is left empty. Without it the field is optional. */
  required?: string
  max?: number
  rows?: number
  type?: 'tel' | 'email' | 'date'
  /** Kept together, closed, under "Texto em inglês". */
  english?: boolean
}

export type Collection = {
  table: Table
  title: string
  lead: string
  empty: string
  /** Button and window title for a new record: "Criar serviço". */
  create: string
  /** "Guardar serviço" */
  save: string
  fields: Field[]
  /** Column that shows or hides the record on the site. */
  visible: { column: string; hint: string; hiddenLabel: string }
  /** Another yes or no column. */
  flag?: { column: string; label: string; hint: string; badge: string }
  /** The address of the page is made once, from this column, and never changes. */
  slug?: { column: string; prefix?: (values: Record<string, string>) => string; path?: string }
  photos?: { bucket: PhotoBucket; label: string; hint: string; max: number; read: (row: Row) => string[]; write: (photos: string[]) => Record<string, unknown> }
  groups?: { options: Option[]; of: (row: Row) => string }
  row: { title: (row: Row) => string; text?: (row: Row) => string; side?: (row: Row) => string }
  deleteQuestion: (row: Row) => string
}

const noPhotos = () => []
const toLines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean)

export function CollectionPage({ collection, children }: { collection: Collection; children?: React.ReactNode }) {
  const { records, failed, load, save, remove } = useRecords<Row>(collection.table, collection.photos?.bucket, collection.photos?.read ?? noPhotos)
  const [editing, setEditing] = useState<Row | 'new' | null>(null)

  if (failed) return <ErrorNotice message="Não foi possível ler esta lista. Verifique a ligação à internet." onRetry={load} />
  if (!records) return <Loading label="A ler…" />

  const known = collection.groups?.options.map((group) => group.value) ?? []
  const groups = collection.groups
    ? [
        ...collection.groups.options.map((group) => ({ ...group, items: records.filter((row) => collection.groups!.of(row) === group.value) })),
        { value: '_others', label: 'Outros', items: records.filter((row) => !known.includes(collection.groups!.of(row))) },
      ].filter((group) => group.items.length > 0)
    : [{ value: '_all', label: '', items: records }]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{collection.title}</h1>
          <p className="mt-2 max-w-prose text-gray-600">{collection.lead}</p>
        </div>
        <Button onClick={() => setEditing('new')}><Plus className="h-4 w-4" aria-hidden="true" />{collection.create}</Button>
      </div>
      {children}

      {records.length === 0 && <p className="rounded-xl border bg-white p-8 text-gray-600">{collection.empty}</p>}

      {groups.map((group) => group.items.length > 0 && (
        <section key={group.value} aria-label={group.label || collection.title}>
          {group.label && <h2 className="mb-3 text-lg font-bold">{group.label}</h2>}
          <ul className="divide-y rounded-xl border bg-white">
            {group.items.map((row) => {
              const photo = collection.photos?.read(row)[0]
              return (
                <li key={row.id}>
                  <button type="button" onClick={() => setEditing(row)} className="flex w-full items-center gap-4 px-4 py-4 text-left hover:bg-gray-50 sm:px-5">
                    {photo && <Image src={photo} alt="" width={64} height={48} unoptimized className="h-12 w-16 flex-shrink-0 rounded-lg object-cover" />}
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium">{collection.row.title(row)}{!row[collection.visible.column] && <span className="badge badge-completed ml-2">{collection.visible.hiddenLabel}</span>}{collection.flag && Boolean(row[collection.flag.column]) && <span className="badge badge-new ml-2">{collection.flag.badge}</span>}</span>
                      {collection.row.text && <span className="block truncate text-sm text-gray-600">{collection.row.text(row)}</span>}
                      {collection.row.side && <span className="block text-sm tabular-nums text-gray-700 sm:hidden">{collection.row.side(row)}</span>}
                    </span>
                    {collection.row.side && <span className="hidden max-w-[45%] text-right text-sm tabular-nums text-gray-700 sm:block">{collection.row.side(row)}</span>}
                    <ChevronRight className="h-5 w-5 flex-shrink-0 text-gray-500" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}

      {editing && (
        <CollectionForm
          key={editing === 'new' ? 'new' : editing.id}
          collection={collection}
          row={editing === 'new' ? null : editing}
          nextOrder={Math.max(0, ...records.map((row) => row.order)) + 1}
          save={save}
          remove={remove}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}

type FormProps = {
  collection: Collection
  row: Row | null
  nextOrder: number
  save: (values: Partial<Row>, previous: Row | null) => Promise<string | null>
  remove: (row: Row) => Promise<string | null>
  onClose: () => void
}

function CollectionForm({ collection, row, nextOrder, save, remove, onClose }: FormProps) {
  const { fields, visible, slug, flag } = collection
  const [initial] = useState<Record<string, string>>(() => ({
    ...Object.fromEntries(fields.map((field) => {
      const value = row?.[field.name]
      return [field.name, Array.isArray(value) ? value.join('\n') : typeof value === 'string' ? value : field.kind === 'select' && field.required ? field.options?.[0]?.value ?? '' : '']
    })),
    order: String(row?.order ?? nextOrder),
  }))
  const originalPhotos = row && collection.photos ? collection.photos.read(row) : []
  const originalVisible = row ? Boolean(row[visible.column]) : true
  const [values, setValues] = useState(initial)
  const [shown, setShown] = useState(originalVisible)
  const originalFlag = Boolean(flag && row?.[flag.column])
  const [flagged, setFlagged] = useState(originalFlag)
  const [photos, setPhotos] = useState(originalPhotos)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [sendingPhoto, setSendingPhoto] = useState(false)
  const [busy, setBusy] = useState(false)
  const englishRef = useRef<HTMLDetailsElement>(null)
  const dirty = shown !== originalVisible || flagged !== originalFlag || photos.join() !== originalPhotos.join() || Object.keys(initial).some((name) => values[name] !== initial[name])

  const problem = (name: string, value: string): string => {
    if (name === 'order') return /^\d{1,6}$/.test(value.trim()) ? '' : 'Escreva um número inteiro, como 3.'
    const field = fields.find((item) => item.name === name)!
    const text = value.trim()
    if (!text) return field.required ?? ''
    if (field.type === 'tel' && text.replace(/\D/g, '').length < 9) return 'Escreva um número com pelo menos 9 algarismos.'
    if (field.type === 'email' && !/^\S+@\S+\.\S+$/.test(text)) return 'Escreva um email completo, como nome@exemplo.com.'
    return field.max && text.length > field.max ? `Use até ${field.max} letras. Tem ${text.length}.` : ''
  }

  const bind = (name: string) => ({
    id: `field-${name}`,
    name,
    value: values[name],
    error: errors[name] || undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { value } = event.target
      setValues((current) => ({ ...current, [name]: value }))
      if (errors[name]) setErrors((current) => ({ ...current, [name]: problem(name, value) }))
    },
    onBlur: () => { if (values[name] !== initial[name]) setErrors((current) => ({ ...current, [name]: problem(name, values[name]) })) },
  })

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    const wrong = Object.fromEntries(Object.keys(values).map((name) => [name, problem(name, values[name])]))
    setErrors(wrong)
    const first = [...fields.map((field) => field.name), 'order'].find((name) => wrong[name])
    if (first) {
      if (fields.some((field) => field.name === first && field.english) && englishRef.current) englishRef.current.open = true
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    const record: Record<string, unknown> = { order: Number(values.order), [visible.column]: shown, ...(flag && { [flag.column]: flagged }), ...collection.photos?.write(photos) }
    for (const field of fields) {
      const text = values[field.name].trim()
      record[field.name] = field.kind === 'lines' || field.kind === 'checks' ? toLines(text) : text || null
    }
    if (!row && slug) record.slug = slugify(`${slug.prefix?.(values) ?? ''} ${values[slug.column]}`)
    setBusy(true)
    const failure = await save(record as Partial<Row>, row)
    setBusy(false)
    if (failure) setError(failure)
    else onClose()
  }

  const destroy = async () => {
    if (!row || !confirm(collection.deleteQuestion(row))) return
    setBusy(true)
    const failure = await remove(row)
    setBusy(false)
    if (failure) setError(failure)
    else onClose()
  }

  const control = (field: Field) => {
    const props = { ...bind(field.name), label: field.required || field.english ? field.label : `${field.label} (opcional)`, lang: field.english ? 'en' : undefined }
    if (field.kind === 'select') return <Select key={field.name} {...props} helperText={field.hint} options={field.required ? field.options ?? [] : [{ value: '', label: 'Nenhum' }, ...(field.options ?? [])]} />
    if (field.kind === 'checks') {
      const chosen = toLines(values[field.name])
      return (
        <fieldset key={field.name}>
          <legend className="text-sm font-medium text-gray-700">{field.label}</legend>
          {field.hint && <p className="mt-1 text-sm text-gray-600">{field.hint}</p>}
          <div className="mt-2 grid gap-x-4 sm:grid-cols-2">
            {field.options?.map((option) => (
              <label key={option.value} className="flex min-h-11 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="h-5 w-5 flex-shrink-0 accent-primary"
                  checked={chosen.includes(option.value)}
                  onChange={(event) => {
                    const next = event.target.checked ? [...chosen, option.value] : chosen.filter((item) => item !== option.value)
                    setValues((current) => ({ ...current, [field.name]: next.join('\n') }))
                  }}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      )
    }
    if (field.kind === 'textarea' || field.kind === 'lines') return <Textarea key={field.name} {...props} helperText={field.kind === 'lines' ? field.hint ?? 'Uma coisa por linha' : field.hint} rows={field.rows ?? (field.kind === 'lines' ? 5 : 3)} />
    return <Input key={field.name} {...props} helperText={field.hint} type={field.type ?? 'text'} />
  }
  const english = fields.filter((field) => field.english)
  const pageAddress = row && slug?.path ? `${slug.path}/${String(row.slug)}` : null

  return (
    <RecordForm
      title={row ? collection.row.title(row) : collection.create}
      error={error}
      dirty={dirty}
      busy={busy || sendingPhoto}
      submitLabel={row ? collection.save : collection.create}
      onSubmit={submit}
      onClose={onClose}
      onDelete={row ? destroy : undefined}
    >
      {pageAddress && <p className="text-sm"><a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`/pt${pageAddress}`} target="_blank" rel="noopener noreferrer">Ver a página no site</a></p>}
      {collection.photos && <PhotoField label={collection.photos.label} hint={collection.photos.hint} bucket={collection.photos.bucket} photos={photos} onChange={setPhotos} onBusy={setSendingPhoto} max={collection.photos.max} />}
      {fields.filter((field) => !field.english).map(control)}
      {english.length > 0 && (
        <details ref={englishRef} className="rounded-lg border p-4">
          <summary className="flex min-h-11 cursor-pointer items-center font-medium">Texto em inglês</summary>
          <p className="mb-4 text-sm text-gray-600">O que ficar vazio aparece em português na versão inglesa.</p>
          <div className="space-y-4">{english.map(control)}</div>
        </details>
      )}
      <div className="max-w-40"><Input {...bind('order')} label="Posição na lista" inputMode="numeric" /></div>
      {flag && <VisibleCheckbox label={flag.label} hint={flag.hint} checked={flagged} onChange={(event) => setFlagged(event.target.checked)} />}
      <VisibleCheckbox label="Mostrar no site" hint={visible.hint} checked={shown} onChange={(event) => setShown(event.target.checked)} />
    </RecordForm>
  )
}
