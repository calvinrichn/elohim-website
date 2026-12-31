'use client'

import Link from 'next/link'
import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'
import { useServiceNames } from '@/components/admin/useServiceNames'

export default function AdminPriceSectionsPage() {
  const { options } = useServiceNames()
  const sections: Collection = {
    table: 'price_sections',
    title: 'Secções de preços',
    lead: 'Os grupos da página de preços. Uma secção sem preços não aparece no site.',
    empty: 'Ainda não há secções.',
    create: 'Criar secção',
    save: 'Guardar secção',
    slug: { column: 'short_title' },
    visible: { column: 'is_visible', hint: 'Desmarcada, a secção e os seus preços saem do site.', hiddenLabel: 'Escondida' },
    row: { title: (row) => String(row.title), text: (row) => String(row.intro ?? '') },
    deleteQuestion: (row) => `Apagar a secção "${row.title}"?`,
    fields: [
      { name: 'title', label: 'Título', required: 'Escreva o título da secção.', max: 120 },
      { name: 'short_title', label: 'Nome curto', hint: 'Para os botões no topo da página de preços', required: 'Escreva um nome curto.', max: 30 },
      { name: 'intro', label: 'Texto de abertura', kind: 'textarea', max: 400 },
      { name: 'note', label: 'Nota no fim da secção', kind: 'textarea', hint: 'Por exemplo, o que o pacote inclui ou não inclui', max: 800 },
      { name: 'service_slug', label: 'Serviço', kind: 'select', options, hint: 'A secção aparece também na página deste serviço.' },
      { name: 'title_en', label: 'Título em inglês', max: 120, english: true },
      { name: 'short_title_en', label: 'Nome curto em inglês', max: 30, english: true },
      { name: 'intro_en', label: 'Texto de abertura em inglês', kind: 'textarea', max: 400, english: true },
      { name: 'note_en', label: 'Nota em inglês', kind: 'textarea', max: 800, english: true },
    ],
  }
  return (
    <CollectionPage collection={sections}>
      <p><Link className="inline-flex min-h-11 items-center font-medium underline underline-offset-4" href="/admin/prices">Voltar aos preços</Link></p>
    </CollectionPage>
  )
}
