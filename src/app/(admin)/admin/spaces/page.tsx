'use client'

import { useEffect, useState } from 'react'
import { CollectionPage, type Collection, type Option } from '@/components/admin/CollectionPage'
import { useServiceNames } from '@/components/admin/useServiceNames'
import { propertyTypes } from '@/lib/content'
import { createBrowserSupabaseClient } from '@/lib/supabase'

const types = Object.entries(propertyTypes).map(([value, label]) => ({ value, label: label.pt }))

export default function AdminSpacesPage() {
  const { options: services } = useServiceNames()
  const [prices, setPrices] = useState<Option[]>([])
  useEffect(() => {
    let active = true
    createBrowserSupabaseClient().from('price_items').select('slug,name,price').order('order').then(({ data }) => {
      if (active && data) setPrices(data.map((item) => ({ value: item.slug, label: `${item.name}: ${item.price}` })))
    })
    return () => { active = false }
  }, [])

  const spaces: Collection = {
    table: 'spaces',
    title: 'Tipos de espaço',
    lead: 'A página Instalações: o que propõe para casas, lojas, escritórios e outros locais.',
    empty: 'Sem tipos de espaço, o site mostra os originais.',
    create: 'Adicionar espaço',
    save: 'Guardar espaço',
    slug: { column: 'title' },
    visible: { column: 'is_visible', hint: 'Desmarcado, sai da página Instalações.', hiddenLabel: 'Escondido' },
    photos: {
      bucket: 'site-images', label: 'Fotografia', hint: 'Aparece ao lado do texto.', max: 1,
      read: (row) => (typeof row.image_url === 'string' ? [row.image_url] : []),
      write: (photos) => ({ image_url: photos[0] ?? null }),
    },
    row: { title: (row) => String(row.title), text: (row) => String(row.text) },
    deleteQuestion: (row) => `Apagar "${row.title}" da página Instalações?`,
    fields: [
      { name: 'title', label: 'Título', required: 'Escreva o título.', max: 80 },
      { name: 'text', label: 'Texto', kind: 'textarea', required: 'Escreva o texto.', max: 400 },
      { name: 'services', label: 'Serviços sugeridos', kind: 'checks', options: services },
      { name: 'price_item_slug', label: 'Preço de exemplo', kind: 'select', options: prices },
      { name: 'property_type', label: 'Tipo de local no formulário', kind: 'select', options: types, required: 'Escolha o tipo de local.', hint: 'Fica já escolhido quando o cliente pede orçamento a partir daqui.' },
      { name: 'title_en', label: 'Título em inglês', max: 80, english: true },
      { name: 'text_en', label: 'Texto em inglês', kind: 'textarea', max: 400, english: true },
    ],
  }
  return <CollectionPage collection={spaces} />
}
