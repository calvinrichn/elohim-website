import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Lang } from '@/lib/content'

/** Opening of every inner page: the title, one paragraph, optional actions and an optional picture. */
export function PageHead({ locale, title, lead, crumbs = [], children, media }: {
  locale: Lang
  title: string
  lead: string
  crumbs?: { href: string; label: string }[]
  children?: ReactNode
  media?: ReactNode
}) {
  const words = (
    <div>
      {crumbs.length > 0 && (
        <nav className="crumbs" aria-label={locale === 'pt' ? 'Caminho' : 'Breadcrumb'}>
          <ol>
            {crumbs.map((crumb) => <li key={crumb.href}><Link href={crumb.href}>{crumb.label}</Link></li>)}
          </ol>
        </nav>
      )}
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children && <div className="btns">{children}</div>}
    </div>
  )
  return (
    <section className="page-head">
      {media ? <div className="wrap split split--mid">{words}<div className="photo">{media}</div></div> : <div className="wrap">{words}</div>}
    </section>
  )
}
