'use client'

import { CollectionPage, type Collection, type Row } from '@/components/admin/CollectionPage'
import { useServiceNames } from '@/components/admin/useServiceNames'

const pages = [
  { value: '/orcamento', label: 'Pedir orçamento' },
  { value: '/produtos', label: 'Produtos' },
  { value: '/servicos', label: 'Serviços' },
  { value: '/precos', label: 'Preços' },
  { value: '/contacto', label: 'Contacto' },
]
const day = (value: unknown) => String(value).split('-').reverse().join('/')

function dates(row: Row): string {
  if (row.starts_on && row.ends_on) return `De ${day(row.starts_on)} a ${day(row.ends_on)}`
  if (row.ends_on) return `Até ${day(row.ends_on)}`
  return row.starts_on ? `Desde ${day(row.starts_on)}` : 'Sem data de fim'
}

export default function AdminSlidesPage() {
  const { options } = useServiceNames()
  const slides: Collection = {
    table: 'slides',
    title: 'Entrada e promoções',
    lead: 'Os slides do topo da página inicial, por esta ordem. Junte aqui as suas promoções, com datas se quiser.',
    empty: 'Sem slides, a entrada mostra só o original.',
    create: 'Criar slide',
    save: 'Guardar slide',
    visible: { column: 'is_visible', hint: 'Desmarcado, fica guardado para usar depois.', hiddenLabel: 'Escondido' },
    photos: {
      bucket: 'site-images', label: 'Fotografia', hint: 'Deitada e com 1600 px ou mais. No computador o texto fica à esquerda, por isso o assunto deve estar ao centro ou à direita.', max: 1,
      read: (row) => (typeof row.image_url === 'string' ? [row.image_url] : []),
      write: (photos) => ({ image_url: photos[0] ?? null }),
    },
    row: { title: (row) => String(row.title), text: (row) => String(row.text ?? ''), side: dates },
    deleteQuestion: (row) => `Apagar o slide "${row.title}"?`,
    fields: [
      { name: 'title', label: 'Título', required: 'Escreva o título do slide.', max: 60 },
      { name: 'text', label: 'Texto', kind: 'textarea', hint: 'Uma ou duas frases. Os preços ficam melhor na página de preços.', max: 180 },
      { name: 'button', label: 'Palavras do botão', hint: 'Exemplo: Marcar visita', max: 30 },
      { name: 'link', label: 'O botão abre', kind: 'select', required: 'Escolha a página.', options: [...pages, ...options.map((service) => ({ value: `/servicos/${service.value}`, label: `Serviço: ${service.label}` }))] },
      { name: 'starts_on', label: 'Começa em', type: 'date', hint: 'Só para promoções. Vazio começa já.' },
      { name: 'ends_on', label: 'Último dia', type: 'date', hint: 'Depois deste dia sai sozinho do site.' },
      { name: 'title_en', label: 'Título em inglês', max: 60, english: true },
      { name: 'text_en', label: 'Texto em inglês', kind: 'textarea', max: 180, english: true },
      { name: 'button_en', label: 'Palavras do botão em inglês', max: 30, english: true },
    ],
  }
  return <CollectionPage collection={slides} />
}
