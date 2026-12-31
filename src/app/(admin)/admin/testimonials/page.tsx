'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'

const testimonials: Collection = {
  table: 'testimonials',
  title: 'Testemunhos',
  lead: 'O que os clientes disseram, com as palavras deles e com autorização para publicar. Os seis primeiros aparecem na página inicial.',
  empty: 'Ainda não há testemunhos. A secção só aparece no site quando adicionar o primeiro.',
  create: 'Adicionar testemunho',
  save: 'Guardar testemunho',
  visible: { column: 'is_visible', hint: 'Desmarcado, o testemunho fica guardado só aqui.', hiddenLabel: 'Escondido' },
  row: { title: (row) => `${row.name}, ${row.place}`, text: (row) => String(row.text) },
  deleteQuestion: (row) => `Apagar o testemunho de ${row.name}?`,
  fields: [
    { name: 'name', label: 'Nome do cliente', required: 'Escreva o nome do cliente.', max: 80 },
    { name: 'place', label: 'Bairro ou empresa', required: 'Escreva o bairro ou a empresa.', max: 80 },
    { name: 'text', label: 'O que disse', kind: 'textarea', rows: 4, required: 'Escreva o que o cliente disse.', max: 500 },
    { name: 'text_en', label: 'Tradução para inglês', kind: 'textarea', rows: 4, max: 500, english: true },
  ],
}

export default function AdminTestimonialsPage() {
  return <CollectionPage collection={testimonials} />
}
