import { CircleAlert, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function ErrorNotice({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-lg border border-red-600 bg-red-50 p-4 text-red-800">
      <CircleAlert className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <p className="flex-1">{message}</p>
      {onRetry && <Button type="button" size="sm" variant="outline" onClick={onRetry}>Tentar outra vez</Button>}
    </div>
  )
}

export function Loading({ label }: { label: string }) {
  return (
    <p role="status" className="flex items-center justify-center gap-3 py-16 text-gray-600">
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />{label}
    </p>
  )
}
