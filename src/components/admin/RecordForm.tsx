'use client'

import type { ReactNode } from 'react'
import { Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AdminDialog } from './AdminDialog'
import { ErrorNotice } from './Notice'

type Props = {
  title: string
  error: string
  dirty: boolean
  busy: boolean
  submitLabel: string
  onSubmit: (event: React.FormEvent) => void
  onClose: () => void
  onDelete?: () => void
  children: ReactNode
}

/** The window around the service and project forms. Closing it with unsaved changes asks first. */
export function RecordForm({ title, error, dirty, busy, submitLabel, onSubmit, onClose, onDelete, children }: Props) {
  const close = () => {
    if (!dirty || confirm('Sair sem guardar as alterações?')) onClose()
  }
  return (
    <AdminDialog open titleId="record-title" onClose={close}>
      <div className="flex items-center gap-4 border-b p-6">
        <h2 id="record-title" className="min-w-0 flex-1 break-words text-2xl font-bold">{title}</h2>
        <button type="button" onClick={close} aria-label="Fechar formulário" className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-lg text-gray-600 hover:bg-gray-100">
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <form onSubmit={onSubmit} noValidate className="space-y-6 p-6">
        {children}
        {error && <ErrorNotice message={error} />}
        <div className="flex flex-wrap gap-3 border-t pt-6">
          <Button type="submit" loading={busy}>{submitLabel}</Button>
          <Button type="button" variant="outline" onClick={close}>Cancelar</Button>
          {onDelete && (
            <Button type="button" variant="ghost" className="ml-auto text-red-700" onClick={onDelete} disabled={busy}>
              <Trash2 className="h-4 w-4" aria-hidden="true" />Apagar
            </Button>
          )}
        </div>
      </form>
    </AdminDialog>
  )
}
