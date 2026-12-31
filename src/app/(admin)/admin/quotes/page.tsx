'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { ErrorNotice, Loading } from '@/components/admin/Notice'
import { QuoteList } from '@/components/admin/QuoteList'
import { QuoteSheet } from '@/components/admin/QuoteSheet'
import { useServiceNames } from '@/components/admin/useServiceNames'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cityLabels, formatDate, propertyLabel, statuses, type Quote, type QuoteStatus } from '@/lib/admin'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const LIMIT = 1000

/** Lower case and without accents, so that "eletrica" finds "eléctrica" typed either way. */
const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function csvCell(value: string) {
  // A cell starting with =, +, - or @ would run as a formula in Excel.
  const safe = /^\s*[=+\-@]/.test(value) ? `'${value}` : value
  return `"${safe.replace(/"/g, '""')}"`
}

export default function AdminQuotesPage() {
  const { serviceName } = useServiceNames()
  const [quotes, setQuotes] = useState<Quote[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<QuoteStatus | ''>('')
  const [selected, setSelected] = useState<Quote | null>(null)

  const load = useCallback(async () => {
    setFailed(false)
    const { data, error } = await createBrowserSupabaseClient().from('quotes').select('*').order('created_at', { ascending: false }).limit(LIMIT)
    if (error) return setFailed(true)
    setQuotes(data as Quote[])
  }, [])

  useEffect(() => { void load() }, [load])

  const shown = useMemo(() => {
    const words = plain(search.trim())
    const digits = search.replace(/\D/g, '')
    return (quotes ?? []).filter((quote) => {
      if (status && quote.status !== status) return false
      if (!words) return true
      return (
        plain(`${quote.name} ${quote.neighborhood} ${serviceName(quote.service_type)} ${quote.message ?? ''}`).includes(words) ||
        (digits.length > 2 && quote.phone.replace(/\D/g, '').includes(digits))
      )
    })
  }, [quotes, search, status, serviceName])

  const exportCsv = () => {
    const rows = shown.map((quote) => [
      formatDate(quote.created_at), statuses.find((item) => item.value === quote.status)?.label ?? quote.status, quote.name, quote.phone, quote.neighborhood,
      cityLabels[quote.city] ?? quote.city, serviceName(quote.service_type), propertyLabel(quote.property_type), quote.message ?? '', quote.admin_notes ?? '',
    ])
    const header = ['Data', 'Estado', 'Nome', 'Telefone', 'Bairro', 'Cidade', 'Serviço', 'Tipo de local', 'Mensagem', 'Notas']
    // The mark at the start makes Excel read the accents; it separates columns by ";" in Portuguese.
    const csv = '\ufeff' + [header, ...rows].map((row) => row.map(csvCell).join(';')).join('\r\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    link.download = `pedidos-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  if (failed) return <ErrorNotice message="Não foi possível ler os pedidos. Verifique a ligação à internet." onRetry={load} />
  if (!quotes) return <Loading label="A ler os pedidos…" />

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Pedidos de orçamento</h1>
        <Button variant="outline" onClick={exportCsv} disabled={!shown.length}><Download className="h-4 w-4" aria-hidden="true" />Exportar para Excel</Button>
      </div>

      <div className="max-w-md">
        <Input id="quote-search" type="search" label="Procurar" helperText="Nome, telefone, bairro, serviço ou texto da mensagem" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
        {[{ value: '' as const, label: 'Todos' }, ...statuses].map((item) => {
          const total = item.value ? quotes.filter((quote) => quote.status === item.value).length : quotes.length
          return (
            <button
              key={item.value}
              type="button"
              aria-pressed={status === item.value}
              onClick={() => setStatus(item.value)}
              className={cn('min-h-11 rounded-lg border px-4 text-sm font-medium', status === item.value ? 'border-primary bg-primary text-white' : 'border-gray-400 bg-white hover:bg-gray-50')}
            >
              {item.label} <span className="tabular-nums">{total}</span>
            </button>
          )
        })}
      </div>

      {shown.length > 0 ? (
        <QuoteList quotes={shown} serviceName={serviceName} onOpen={setSelected} />
      ) : (
        <div className="rounded-xl border bg-white p-8 text-gray-600">
          {quotes.length === 0 ? 'Ainda não chegou nenhum pedido. Os que forem enviados no site aparecem aqui.' : 'Nenhum pedido corresponde à procura.'}
          {quotes.length > 0 && <Button size="sm" variant="outline" className="ml-4" onClick={() => { setSearch(''); setStatus('') }}>Mostrar todos</Button>}
        </div>
      )}
      {quotes.length === LIMIT && <p className="text-sm text-gray-600">São mostrados os {LIMIT} pedidos mais recentes.</p>}

      {selected && (
        <QuoteSheet
          key={selected.id}
          quote={selected}
          serviceName={serviceName}
          onClose={() => setSelected(null)}
          onSaved={(saved) => { setQuotes(quotes.map((quote) => (quote.id === saved.id ? saved : quote))); setSelected(null) }}
          onDeleted={(id) => { setQuotes(quotes.filter((quote) => quote.id !== id)); setSelected(null) }}
        />
      )}
    </div>
  )
}
