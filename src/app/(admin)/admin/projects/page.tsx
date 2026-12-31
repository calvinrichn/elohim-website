'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'
import { useServiceNames } from '@/components/admin/useServiceNames'

export default function AdminProjectsPage() {
  const { options, serviceName } = useServiceNames()
  const projects: Collection = {
    table: 'projects',
    title: 'Obras',
    lead: 'As obras visíveis aparecem na página Instalações. Publique fotografias só com autorização do cliente, como dizem os termos.',
    empty: 'Ainda não há obras. A primeira que adicionar passa a aparecer no site.',
    create: 'Adicionar obra',
    save: 'Guardar obra',
    slug: { column: 'title', path: '/projetos' },
    visible: { column: 'is_published', hint: 'Desmarcado, a obra fica guardada só aqui.', hiddenLabel: 'Escondida' },
    photos: {
      bucket: 'project-images', label: 'Fotografias', hint: 'Até 12. A primeira é a capa. A localização GPS é retirada de cada fotografia.', max: 12,
      read: (row) => Array.from(new Set([...(typeof row.cover_image === 'string' ? [row.cover_image] : []), ...((row.images as string[] | null) ?? [])])),
      write: (photos) => ({ cover_image: photos[0] ?? null, images: photos.slice(1) }),
    },
    row: { title: (row) => String(row.title), text: (row) => `${serviceName(String(row.category))}, ${row.location}` },
    deleteQuestion: (row) => `Apagar "${row.title}" e as suas fotografias? Para a tirar só por algum tempo, desmarque antes "Mostrar no site".`,
    fields: [
      { name: 'title', label: 'Título', hint: 'Exemplo: Oito câmaras numa loja', required: 'Escreva o título da obra.', max: 100 },
      { name: 'category', label: 'Serviço', kind: 'select', options: [...options, { value: 'other', label: 'Outro serviço' }], required: 'Escolha o serviço.' },
      { name: 'location', label: 'Bairro e cidade', hint: 'Sem rua nem número, para proteger o cliente', required: 'Escreva o bairro e a cidade.', max: 100 },
      { name: 'description', label: 'O que foi feito', kind: 'textarea', rows: 5, required: 'Diga em poucas frases o que foi instalado.', max: 3000 },
      { name: 'title_en', label: 'Título em inglês', max: 100, english: true },
      { name: 'description_en', label: 'O que foi feito, em inglês', kind: 'textarea', rows: 5, max: 3000, english: true },
    ],
  }
  return <CollectionPage collection={projects} />
}
