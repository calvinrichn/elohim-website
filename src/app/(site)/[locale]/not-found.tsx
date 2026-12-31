'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useSite } from '@/components/taste/SiteContext'

export default function NotFound() {
  const locale = useParams()?.locale === 'en' ? 'en' : 'pt'
  const { lost } = useSite()
  return (
    <main id="top" className="page-head lost">
      <div className="wrap">
        <h1>{lost.title}</h1>
        <p className="lead">{lost.text}</p>
        <div className="btns">
          <Link className="btn btn--primary" href={`/${locale}/servicos`}>{lost.services}</Link>
          <Link className="btn btn--line" href={`/${locale}/precos`}>{lost.prices}</Link>
        </div>
      </div>
    </main>
  )
}
