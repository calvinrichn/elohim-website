'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CollectionPage, type Collection, type Option } from '@/components/admin/CollectionPage'
import { ErrorNotice, Loading } from '@/components/admin/Notice'
import { useServiceNames } from '@/components/admin/useServiceNames'
import { createBrowserSupabaseClient } from '@/lib/supabase'

export default function AdminPricesPage() {
  const { options: services } = useServiceNames()
  const [sections, setSections] = useState<Option[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    createBrowserSupabaseClient().from('price_sections').select('slug,title').order('order').then(({ data, error }) => {
      if (error) setFailed(true)
      else setSections(data.map((section) => ({ value: section.slug, label: section.title })))
    })
  }, [])

  if (failed) return <ErrorNotice message="Não foi possível ler as secções de preços. Verifique a ligação à internet." onRetry={() => window.location.reload()} />
  if (!sections) return <Loading label="A ler os preços…" />
  if (!sections.length) return <p className="rounded-xl border bg-white p-8">Crie primeiro uma secção. <Link className="underline underline-offset-4" href="/admin/prices/sections">Abrir as secções</Link></p>

  const prices: Collection = {
    table: 'price_items',
    title: 'Preços',
    lead: 'As linhas da página de preços, que aparecem também na página de cada serviço.',
    empty: 'Ainda não há preços.',
    create: 'Adicionar preço',
    save: 'Guardar preço',
    slug: { column: 'name', prefix: (values) => values.section_slug },
    visible: { column: 'is_visible', hint: 'Desmarcado, o preço fica guardado só aqui.', hiddenLabel: 'Escondido' },
    flag: { column: 'on_home', label: 'Mostrar na página inicial', hint: 'Aparece na lista de preços da página inicial.', badge: 'Página inicial' },
    groups: { options: sections, of: (row) => String(row.section_slug) },
    row: { title: (row) => String(row.name), side: (row) => String(row.price) },
    deleteQuestion: (row) => `Apagar o preço "${row.name}"?`,
    fields: [
      { name: 'name', label: 'Pacote ou trabalho', required: 'Escreva o nome do pacote ou do trabalho.', max: 120 },
      { name: 'price', label: 'Preço', hint: 'Exemplo: 31.500 MZN ou 28.000 – 45.000 MZN', required: 'Escreva o preço.', max: 120 },
      { name: 'section_slug', label: 'Secção', kind: 'select', options: sections, required: 'Escolha a secção.' },
      { name: 'details', label: 'O que inclui', kind: 'lines', rows: 4 },
      { name: 'service_slug', label: 'Mostrar também na página do serviço', kind: 'select', options: services, hint: 'Só é preciso quando a secção não pertence já a esse serviço.' },
      { name: 'name_en', label: 'Nome em inglês', max: 120, english: true },
      { name: 'price_en', label: 'Preço em inglês, se tiver palavras', hint: 'Os números são convertidos sozinhos.', max: 120, english: true },
      { name: 'details_en', label: 'O que inclui, em inglês', kind: 'lines', rows: 4, english: true },
    ],
  }
  return (
    <CollectionPage collection={prices}>
      <p><Link className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/admin/prices/sections">Mudar as secções e as suas notas</Link></p>
    </CollectionPage>
  )
}
