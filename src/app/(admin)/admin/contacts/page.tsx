'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'

const contacts: Collection = {
  table: 'contacts',
  title: 'Pessoas de contacto',
  lead: 'Aparecem na página de contactos e no rodapé. O número principal e o WhatsApp mudam-se em Definições.',
  empty: 'Sem pessoas na lista, o site mostra os contactos originais.',
  create: 'Adicionar pessoa',
  save: 'Guardar pessoa',
  visible: { column: 'is_visible', hint: 'Desmarcado, este contacto sai do site.', hiddenLabel: 'Escondido' },
  row: { title: (row) => String(row.name), text: (row) => [row.phone, row.phone2, row.email].filter(Boolean).join(', ') },
  deleteQuestion: (row) => `Apagar ${row.name} dos contactos do site?`,
  fields: [
    { name: 'name', label: 'Nome', required: 'Escreva o nome.', max: 60 },
    { name: 'phone', label: 'Telefone', type: 'tel', hint: 'Exemplo: +258 84 000 0000', required: 'Escreva o telefone.', max: 24 },
    { name: 'phone2', label: 'Outro telefone', type: 'tel', max: 24 },
    { name: 'email', label: 'Email', type: 'email', max: 120 },
  ],
}

export default function AdminContactsPage() {
  return <CollectionPage collection={contacts} />
}
