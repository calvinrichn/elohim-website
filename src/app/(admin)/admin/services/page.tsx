'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'

const groups = [
  { value: 'security', label: 'Segurança electrónica' },
  { value: 'electricity', label: 'Electricidade e energia' },
]

const services: Collection = {
  table: 'services',
  title: 'Serviços',
  lead: 'O que mudar aqui aparece logo no site.',
  empty: 'Sem serviços na base de dados, o site mostra os originais. Execute o ficheiro supabase/schema.sql para os trazer para aqui.',
  create: 'Criar serviço',
  save: 'Guardar serviço',
  slug: { column: 'title', path: '/servicos' },
  visible: { column: 'is_active', hint: 'Desmarcado, o serviço sai do menu, das listas e do formulário de orçamento.', hiddenLabel: 'Escondido' },
  flag: { column: 'on_home', label: 'Mostrar na página inicial', hint: 'Sem nenhum escolhido, aparecem os seis primeiros. É também a lista do fundo do site.', badge: 'Página inicial' },
  photos: {
    bucket: 'service-images', label: 'Fotografia', hint: 'Sem fotografia, o site usa a que já tem para este serviço.', max: 1,
    read: (row) => (typeof row.image_url === 'string' ? [row.image_url] : []),
    write: (photos) => ({ image_url: photos[0] ?? null }),
  },
  groups: { options: groups, of: (row) => String(row.category) },
  row: { title: (row) => String(row.title), text: (row) => String(row.short_description), side: (row) => String(row.price_example ?? 'Sob consulta') },
  deleteQuestion: (row) => `Apagar "${row.title}" do site? Para o tirar só por algum tempo, desmarque antes "Mostrar no site".`,
  fields: [
    { name: 'title', label: 'Nome do serviço', required: 'Escreva o nome do serviço.', max: 80 },
    { name: 'price_example', label: 'Preço', hint: 'Exemplo: 21.000 – 125.000 MZN. Vazio aparece como "Sob consulta".', max: 80 },
    { name: 'category', label: 'Grupo', kind: 'select', options: groups, required: 'Escolha o grupo.' },
    { name: 'short_description', label: 'Frase do cartão', required: 'Escreva uma frase para o cartão.', max: 160 },
    { name: 'description', label: 'Texto de abertura da página', kind: 'textarea', required: 'Escreva o texto de abertura da página.', max: 600 },
    { name: 'features', label: 'O que inclui', kind: 'lines', required: 'Escreva pelo menos uma coisa que o serviço inclui.' },
    { name: 'title_en', label: 'Nome em inglês', max: 80, english: true },
    { name: 'short_description_en', label: 'Frase do cartão em inglês', max: 160, english: true },
    { name: 'description_en', label: 'Texto de abertura em inglês', kind: 'textarea', max: 600, english: true },
    { name: 'features_en', label: 'O que inclui em inglês', kind: 'lines', english: true },
  ],
}

export default function AdminServicesPage() {
  return <CollectionPage collection={services} />
}
