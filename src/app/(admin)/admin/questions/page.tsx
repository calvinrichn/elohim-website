'use client'

import { CollectionPage, type Collection } from '@/components/admin/CollectionPage'

const questions: Collection = {
  table: 'faqs',
  title: 'Perguntas',
  lead: 'As perguntas da página inicial. Confirme que as respostas dizem o mesmo que os termos.',
  empty: 'Sem perguntas, a secção desaparece da página inicial.',
  create: 'Adicionar pergunta',
  save: 'Guardar pergunta',
  visible: { column: 'is_visible', hint: 'Desmarcada, a pergunta fica guardada só aqui.', hiddenLabel: 'Escondida' },
  row: { title: (row) => String(row.question), text: (row) => String(row.answer) },
  deleteQuestion: (row) => `Apagar a pergunta "${row.question}"?`,
  fields: [
    { name: 'question', label: 'Pergunta', required: 'Escreva a pergunta.', max: 140 },
    { name: 'answer', label: 'Resposta', kind: 'textarea', rows: 4, required: 'Escreva a resposta.', max: 600 },
    { name: 'question_en', label: 'Pergunta em inglês', max: 140, english: true },
    { name: 'answer_en', label: 'Resposta em inglês', kind: 'textarea', rows: 4, max: 600, english: true },
  ],
}

export default function AdminQuestionsPage() {
  return <CollectionPage collection={questions} />
}
