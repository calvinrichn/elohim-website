'use client'

import { useCallback, useEffect, useState } from 'react'
import { deletePhotos, refreshSite, saveErrorMessage, type PhotoBucket } from '@/lib/admin'
import { createBrowserSupabaseClient } from '@/lib/supabase'

export type Table = 'services' | 'projects' | 'products' | 'price_sections' | 'price_items' | 'faqs' | 'testimonials' | 'contacts' | 'legal_sections' | 'slides' | 'spaces'
type BaseRecord = { id: string; order: number }

/** Reading, saving and deleting for a table that the public site shows. */
export function useRecords<T extends BaseRecord>(table: Table, bucket: PhotoBucket | undefined, photosOf: (record: T) => string[]) {
  const [records, setRecords] = useState<T[] | null>(null)
  const [failed, setFailed] = useState(false)

  const load = useCallback(async () => {
    setFailed(false)
    const { data, error } = await createBrowserSupabaseClient().from(table).select('*').order('order')
    if (error) return setFailed(true)
    setRecords(data as T[])
  }, [table])

  useEffect(() => { void load() }, [load])

  /** Resolves to an error message, or null when it was saved. */
  const save = async (values: Partial<T>, previous: T | null): Promise<string | null> => {
    const from = createBrowserSupabaseClient().from(table)
    const { data, error } = previous
      ? await from.update(values as never).eq('id', previous.id).select().single()
      : await from.insert(values as never).select().single()
    if (error || !data) return saveErrorMessage(error)
    const saved = data as T
    setRecords((current) => [...(current ?? []).filter((item) => item.id !== saved.id), saved].sort((a, b) => a.order - b.order))
    if (previous && bucket) await deletePhotos(photosOf(previous).filter((photo) => !photosOf(saved).includes(photo)), bucket)
    await refreshSite()
    return null
  }

  const remove = async (record: T): Promise<string | null> => {
    const { data, error } = await createBrowserSupabaseClient().from(table).delete().eq('id', record.id).select('id')
    if (error?.code === '23503') return 'Esta secção ainda tem preços. Apague ou mude primeiro os preços dela.'
    if (error || !data?.length) return 'Não foi apagado. Verifique a ligação à internet e tente outra vez.'
    setRecords((current) => (current ?? []).filter((item) => item.id !== record.id))
    if (bucket) await deletePhotos(photosOf(record), bucket)
    await refreshSite()
    return null
  }

  return { records, failed, load, save, remove }
}
