'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'
import { useServiceNames } from '@/components/admin/useServiceNames'

export default function AdminProductsPage() {
  const { options } = useServiceNames()
  const products: Collection = {
    table: 'products',
    title: 'Produtos',
    lead: 'Fotografias, preço e descrição do que vende e instala. Os seis primeiros aparecem na página inicial.',
    empty: 'Ainda não há produtos. O primeiro que adicionar passa a aparecer no site.',
    create: 'Adicionar produto',
    save: 'Guardar produto',
    slug: { column: 'name', path: '/produtos' },
    visible: { column: 'is_visible', hint: 'Desmarcado, o produto fica guardado só aqui.', hiddenLabel: 'Escondido' },
    photos: {
      bucket: 'product-images', label: 'Fotografias', hint: 'Até 8. A primeira é a capa. Pode tirá-las agora com o telemóvel.', max: 8,
      read: (row) => (row.images as string[] | null) ?? [],
      write: (photos) => ({ images: photos }),
    },
    groups: { options, of: (row) => String(row.service_slug ?? '') },
    row: { title: (row) => String(row.name), text: (row) => String(row.description), side: (row) => String(row.price ?? 'Sob consulta') },
    deleteQuestion: (row) => `Apagar "${row.name}" e as suas fotografias? Para o tirar só por algum tempo, desmarque antes "Mostrar no site".`,
    fields: [
      { name: 'name', label: 'Nome do produto', required: 'Escreva o nome do produto.', max: 100 },
      { name: 'price', label: 'Preço', hint: 'Exemplo: 4.500 MZN. Vazio aparece como "Sob consulta".', max: 80 },
      { name: 'service_slug', label: 'Serviço', kind: 'select', options, hint: 'O produto aparece também na página deste serviço.' },
      { name: 'brand', label: 'Marca', max: 60 },
      { name: 'description', label: 'Descrição', kind: 'textarea', required: 'Escreva uma ou duas frases sobre o produto.', max: 600 },
      { name: 'includes', label: 'Características ou o que está incluído', kind: 'lines' },
      { name: 'name_en', label: 'Nome em inglês', max: 100, english: true },
      { name: 'description_en', label: 'Descrição em inglês', kind: 'textarea', max: 600, english: true },
      { name: 'includes_en', label: 'Características em inglês', kind: 'lines', english: true },
    ],
  }
  return <CollectionPage collection={products} />
}
