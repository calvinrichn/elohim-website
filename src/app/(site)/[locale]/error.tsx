'use client'

import { useSite } from '@/components/taste/SiteContext'
import { getWhatsAppUrl } from '@/lib/utils'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { whatsapp, lost } = useSite()
  return (
    <main id="top" className="page-head lost">
      <div className="wrap">
        <h1>{lost['error-title']}</h1>
        <p className="lead">{lost['error-text']}</p>
        <div className="btns">
          <button type="button" className="btn btn--primary" onClick={reset}>{lost.retry}</button>
          <a className="btn btn--line" href={getWhatsAppUrl(undefined, whatsapp)} target="_blank" rel="noopener noreferrer">{lost.whatsapp}</a>
        </div>
      </div>
    </main>
  )
}
