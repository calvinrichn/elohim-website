'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface AdminDialogProps {
  open: boolean
  titleId: string
  onClose: () => void
  children: ReactNode
}

export function AdminDialog({ open, titleId, onClose, children }: AdminDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()

    return () => {
      if (dialog.open) dialog.close()
    }
  }, [open])

  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="admin-dialog m-auto w-[calc(100vw-2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-xl border-0 bg-white p-0 shadow-2xl"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}
