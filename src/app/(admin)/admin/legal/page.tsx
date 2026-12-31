'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'

const pages = [
  { value: 'terms', label: 'Termos e condições' },
  { value: 'privacy', label: 'Privacidade' },
]

const legal: Collection = {
  table: 'legal_sections',
  title: 'Termos e privacidade',
  lead: 'As secções das duas páginas legais. Ao mudar uma condição, confirme também as perguntas e os textos que a repetem.',
  empty: 'Sem secções, o site mostra os textos originais.',
  create: 'Adicionar secção',
  save: 'Guardar secção',
  visible: { column: 'is_visible', hint: 'Desmarcada, a secção sai da página.', hiddenLabel: 'Escondida' },
  groups: { options: pages, of: (row) => String(row.page) },
  row: { title: (row) => String(row.title), text: (row) => (row.lines as string[]).join(' ') },
  deleteQuestion: (row) => `Apagar a secção "${row.title}"?`,
  fields: [
    { name: 'page', label: 'Página', kind: 'select', options: pages, required: 'Escolha a página.' },
    { name: 'title', label: 'Título', required: 'Escreva o título da secção.', max: 120 },
    { name: 'lines', label: 'Texto', kind: 'lines', rows: 10, hint: 'Uma cláusula por linha. {email} é trocado pelo email de contacto.', required: 'Escreva pelo menos uma linha.' },
    { name: 'title_en', label: 'Título em inglês', max: 120, english: true },
    { name: 'lines_en', label: 'Texto em inglês', kind: 'lines', rows: 10, hint: 'Pela mesma ordem do português', english: true },
  ],
}

export default function AdminLegalPage() {
  return <CollectionPage collection={legal} />
}
