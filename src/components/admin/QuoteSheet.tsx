'use client'

import { useEffect, useState } from 'react'
import { Mail, MessageCircle, Phone, Trash2, X } from 'lucide-react'
import { AdminDialog } from './AdminDialog'
import { ErrorNotice } from './Notice'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Input'
import { formatDate, internationalPhone, placeLabel, propertyLabel, saveErrorMessage, statuses, type Quote, type QuoteStatus } from '@/lib/admin'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import { texts } from '@/lib/texts'

type Props = {
  quote: Quote
  serviceName: (slug: string) => string
  onClose: () => void
  onSaved: (quote: Quote) => void
  onDeleted: (id: string) => void
}

/** One request, whole: who asked, for what, how to answer, and how far it has gone. */
export function QuoteSheet({ quote, serviceName, onClose, onSaved, onDeleted }: Props) {
  const [status, setStatus] = useState<QuoteStatus>(quote.status)
  const [notes, setNotes] = useState(quote.admin_notes ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const dirty = status !== quote.status || notes !== (quote.admin_notes ?? '')
  const phone = internationalPhone(quote.phone)
  const service = serviceName(quote.service_type)
  const [reply, setReply] = useState(texts['general.resposta'].pt)
  const greeting = reply.replace('{nome}', quote.name).replace('{serviço}', service)

  useEffect(() => {
    let active = true
    createBrowserSupabaseClient().from('site_settings').select('texts').maybeSingle().then(({ data }) => {
      const changed = data?.texts?.['general.resposta']?.pt
      if (active && changed) setReply(changed)
    })
    return () => { active = false }
  }, [])

  const close = () => {
    if (!dirty || confirm('Sair sem guardar as alterações deste pedido?')) onClose()
  }

  const save = async () => {
    setBusy(true)
    setError('')
    const { data, error: failure } = await createBrowserSupabaseClient()
      .from('quotes').update({ status, admin_notes: notes.trim() || null }).eq('id', quote.id).select().single()
    setBusy(false)
    if (failure || !data) return setError(saveErrorMessage(failure))
    onSaved(data as Quote)
  }

  const remove = async () => {
    if (!confirm(`Apagar para sempre o pedido de ${quote.name}? Os dados do cliente não podem ser recuperados.`)) return
    setBusy(true)
    setError('')
    const { data, error: failure } = await createBrowserSupabaseClient().from('quotes').delete().eq('id', quote.id).select('id')
    setBusy(false)
    if (failure || !data?.length) return setError('O pedido não foi apagado. Verifique a ligação à internet e tente outra vez.')
    onDeleted(quote.id)
  }

  return (
    <AdminDialog open titleId="quote-title" onClose={close}>
      <div className="flex items-start gap-4 border-b p-6">
        <div className="min-w-0 flex-1">
          <h2 id="quote-title" className="break-words text-2xl font-bold">{quote.name}</h2>
          <p className="mt-1 text-gray-600">Pedido de {formatDate(quote.created_at)}</p>
        </div>
        <button type="button" onClick={close} aria-label="Fechar pedido" className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg text-gray-600 hover:bg-gray-100">
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <div className="space-y-6 p-6">
        {error && <ErrorNotice message={error} />}

        <div className="flex flex-wrap gap-3">
          <a href={`tel:+${phone}`} className="btn-primary"><Phone className="mr-2 h-5 w-5" aria-hidden="true" />Ligar {quote.phone}</a>
          <a href={`https://wa.me/${phone}?text=${encodeURIComponent(greeting)}`} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />Responder no WhatsApp
          </a>
          {quote.email && <a href={`mailto:${quote.email}`} className="btn-outline"><Mail className="mr-2 h-5 w-5" aria-hidden="true" />{quote.email}</a>}
        </div>

        <dl className="grid gap-4 sm:grid-cols-3">
          <div><dt className="text-sm text-gray-600">Serviço</dt><dd className="font-semibold">{service}</dd></div>
          <div><dt className="text-sm text-gray-600">Tipo de local</dt><dd className="font-semibold">{propertyLabel(quote.property_type)}</dd></div>
          <div><dt className="text-sm text-gray-600">Bairro</dt><dd className="break-words font-semibold">{placeLabel(quote)}</dd></div>
        </dl>

        <div>
          <h3 className="text-sm text-gray-600">O que o cliente escreveu</h3>
          <p className="mt-1 whitespace-pre-line break-words">{quote.message || 'Não deixou mensagem.'}</p>
        </div>

        <div className="space-y-4 border-t pt-6">
          <Select id="quote-status" label="Estado do pedido" value={status} onChange={(event) => setStatus(event.target.value as QuoteStatus)} options={statuses} />
          <Textarea id="quote-notes" label="Notas internas" helperText="O cliente não vê estas notas." rows={3} maxLength={4000} value={notes} onChange={(event) => setNotes(event.target.value)} />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={save} loading={busy} disabled={!dirty}>Guardar pedido</Button>
          <Button type="button" variant="ghost" className="ml-auto text-red-700" onClick={remove} disabled={busy}><Trash2 className="h-4 w-4" aria-hidden="true" />Apagar</Button>
        </div>
      </div>
    </AdminDialog>
  )
}
