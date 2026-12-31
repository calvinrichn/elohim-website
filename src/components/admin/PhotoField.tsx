'use client'

import { useId, useState } from 'react'
import Image from 'next/image'
import { ImagePlus, X } from 'lucide-react'
import { uploadPhoto, type PhotoBucket } from '@/lib/admin'

type Props = {
  label: string
  hint: string
  bucket: PhotoBucket
  photos: string[]
  onChange: (photos: string[]) => void
  /** Tells the form not to save while a photograph is still being sent. */
  onBusy: (busy: boolean) => void
  max: number
  /** For a logo: keeps the transparent ground and shows it whole. */
  logo?: boolean
}

export function PhotoField({ label, hint, bucket, photos, onChange, onBusy, max, logo = false }: Props) {
  const id = useId()
  const [sending, setSending] = useState(0)
  const [error, setError] = useState('')

  const add = async (files: File[]) => {
    const chosen = files.slice(0, max === 1 ? 1 : max - photos.length)
    if (!chosen.length) return
    setError(files.length > chosen.length ? `Só cabem ${max} fotografias. As restantes ficaram de fora.` : '')
    setSending(chosen.length)
    onBusy(true)
    const results = await Promise.allSettled(chosen.map((file) => uploadPhoto(file, bucket, logo)))
    const sent = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []))
    const failed = results.find((result): result is PromiseRejectedResult => result.status === 'rejected')
    if (failed) setError(failed.reason instanceof Error ? failed.reason.message : 'A fotografia não foi enviada.')
    if (sent.length) onChange(max === 1 ? sent : [...photos, ...sent])
    setSending(0)
    onBusy(false)
  }

  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium text-gray-700">{label}</legend>
      <p id={`${id}-hint`} className="mb-3 text-sm text-gray-600">{hint}</p>
      <ul className="flex flex-wrap gap-3">
        {photos.map((photo, index) => (
          <li key={photo} className="relative">
            <Image src={photo} alt={`Fotografia ${index + 1}`} width={128} height={96} unoptimized className={`h-24 w-32 rounded-lg border ${logo ? 'object-contain p-2' : 'object-cover'}`} />
            {max > 1 && index === 0 && <span className="absolute bottom-1 left-1 rounded bg-primary px-1.5 text-xs text-white">Capa</span>}
            <button
              type="button"
              onClick={() => onChange(photos.filter((item) => item !== photo))}
              aria-label={`Retirar fotografia ${index + 1}`}
              className="absolute right-0 top-0 grid h-11 w-11 place-items-center"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white"><X className="h-4 w-4" aria-hidden="true" /></span>
            </button>
          </li>
        ))}
        {(max === 1 || photos.length < max) && (
          <li>
            <label className="flex h-24 w-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-gray-500 text-sm font-medium text-primary hover:bg-gray-50 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
              {sending ? 'A enviar…' : max === 1 && photos.length ? 'Trocar' : 'Adicionar'}
              <span className="sr-only"> ({label})</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple={max > 1}
                disabled={sending > 0}
                aria-describedby={`${id}-hint`}
                className="sr-only"
                onChange={(event) => {
                  void add(Array.from(event.target.files ?? []))
                  event.target.value = ''
                }}
              />
            </label>
          </li>
        )}
      </ul>
      <p role="status" className="sr-only">{sending ? 'A enviar fotografias' : ''}</p>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </fieldset>
  )
}
