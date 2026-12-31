'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Image as ImageIcon, Megaphone, Package, Settings, Tag, Type } from 'lucide-react'
import { ErrorNotice, Loading } from '@/components/admin/Notice'
import { QuoteList } from '@/components/admin/QuoteList'
import { QuoteSheet } from '@/components/admin/QuoteSheet'
import { useServiceNames } from '@/components/admin/useServiceNames'
import type { Quote } from '@/lib/admin'
import { createBrowserSupabaseClient } from '@/lib/supabase'

const changes = [
  { href: '/admin/slides', label: 'Entrada e promoções', text: 'Os slides do topo da página inicial', icon: Megaphone },
  { href: '/admin/settings', label: 'Nome, logótipo e contactos', text: 'Também o horário, a morada e as redes sociais', icon: Settings },
  { href: '/admin/products', label: 'Produtos', text: 'Fotografias, preços e descrições', icon: Package },
  { href: '/admin/prices', label: 'Tabela de preços', text: 'Cada linha e o que aparece no início', icon: Tag },
  { href: '/admin/texts', label: 'Textos', text: 'Títulos, frases, botões e menu', icon: Type },
  { href: '/admin/settings#photos-title', label: 'Fotografias do site', text: 'As das páginas Sobre, Contacto e outras', icon: ImageIcon },
]

type Data = { waiting: Quote[]; waitingCount: number; open: number; total: number }

/** Opens on the one thing that cannot wait: who has not been answered yet, oldest first. */
export default function AdminDashboardPage() {
  const { serviceName } = useServiceNames()
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)
  const [selected, setSelected] = useState<Quote | null>(null)

  const load = useCallback(async () => {
    setFailed(false)
    const quotes = () => createBrowserSupabaseClient().from('quotes')
    const [waiting, open, total] = await Promise.all([
      quotes().select('*', { count: 'exact' }).eq('status', 'new').order('created_at').limit(10),
      quotes().select('id', { count: 'exact', head: true }).in('status', ['contacted', 'quoted', 'approved']),
      quotes().select('id', { count: 'exact', head: true }),
    ])
    if (waiting.error || open.error || total.error) return setFailed(true)
    setData({ waiting: waiting.data as Quote[], waitingCount: waiting.count ?? 0, open: open.count ?? 0, total: total.count ?? 0 })
  }, [])

  useEffect(() => { void load() }, [load])

  if (failed) return <ErrorNotice message="Não foi possível ler os pedidos. Verifique a ligação à internet." onRetry={load} />
  if (!data) return <Loading label="A ler os pedidos…" />

  const count = data.waitingCount
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {count === 0 ? 'Todos os pedidos foram respondidos' : count === 1 ? '1 pedido por responder' : `${count} pedidos por responder`}
        </h1>
        <p className="mt-2 text-gray-600">
          {data.total === 0
            ? 'Ainda não chegou nenhum pedido. Os que forem enviados no site aparecem aqui.'
            : `${data.open} em curso e ${data.total} recebidos no total.`}{' '}
          <Link href="/admin/quotes" className="font-medium text-primary underline underline-offset-4">Ver todos os pedidos</Link>
        </p>
      </div>
      {data.waiting.length > 0 && <QuoteList quotes={data.waiting} serviceName={serviceName} onOpen={setSelected} />}
      {count > data.waiting.length && <p className="text-gray-600">São os {data.waiting.length} mais antigos. Os restantes estão na lista de pedidos.</p>}

      <section aria-labelledby="change-title">
        <h2 id="change-title" className="mb-3 text-xl font-bold tracking-tight">Mudar o site</h2>
        <ul className="grid gap-px overflow-hidden rounded-xl border bg-gray-200 sm:grid-cols-2">
          {changes.map((item) => (
            <li key={item.href} className="bg-white">
              <Link href={item.href} className="flex h-full min-h-11 items-center gap-4 p-4 hover:bg-gray-50">
                <item.icon className="h-5 w-5 flex-shrink-0 text-gray-600" aria-hidden="true" />
                <span><span className="block font-medium">{item.label}</span><span className="block text-sm text-gray-600">{item.text}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {selected && (
        <QuoteSheet
          key={selected.id}
          quote={selected}
          serviceName={serviceName}
          onClose={() => setSelected(null)}
          onSaved={() => { setSelected(null); void load() }}
          onDeleted={() => { setSelected(null); void load() }}
        />
      )}
    </div>
  )
}
