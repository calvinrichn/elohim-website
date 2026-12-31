import { ChevronRight } from 'lucide-react'
import { formatDate, placeLabel, statuses, type Quote } from '@/lib/admin'
import { cn } from '@/lib/utils'

/** The same list on a phone and on a computer: each row opens the whole request. */
export function QuoteList({ quotes, serviceName, onOpen }: { quotes: Quote[]; serviceName: (slug: string) => string; onOpen: (quote: Quote) => void }) {
  return (
    <ul className="divide-y rounded-xl border bg-white">
      {quotes.map((quote) => {
        const status = statuses.find((item) => item.value === quote.status)
        return (
          <li key={quote.id}>
            <button type="button" onClick={() => onOpen(quote)} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 text-left hover:bg-gray-50 md:grid-cols-[1.4fr_1.4fr_1fr_8rem_1.25rem]">
              <span className="min-w-0">
                <span className={cn('block truncate', quote.status === 'new' ? 'font-bold' : 'font-medium')}>{quote.name}</span>
                <span className="block text-sm tabular-nums text-gray-600">{quote.phone}</span>
              </span>
              <span className="order-3 min-w-0 md:order-none">
                <span className="block truncate">{serviceName(quote.service_type)}</span>
                <span className="block truncate text-sm text-gray-600">{placeLabel(quote)}</span>
              </span>
              <span className="order-4 self-end text-right text-sm tabular-nums text-gray-600 md:order-none md:self-center md:text-left">{formatDate(quote.created_at)}</span>
              <span className="text-right md:text-left"><span className={cn('badge', status?.badge)}>{status?.label ?? quote.status}</span></span>
              <ChevronRight className="hidden h-5 w-5 text-gray-500 md:block" aria-hidden="true" />
            </button>
          </li>
        )
      })}
    </ul>
  )
}
