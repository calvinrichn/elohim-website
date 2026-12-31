import Link from 'next/link'
import { hanken } from './fonts'
import './(site)/site.css'

/** Addresses outside /pt, /en and /admin. Inside a language, [locale]/not-found.tsx answers instead. */
export default function NotFound() {
  return (
    <html lang="pt-MZ" className={hanken.variable}>
      <body>
        <main id="top" className="page-head lost">
          <div className="wrap">
            <h1>Página não encontrada</h1>
            <p className="lead">O endereço mudou ou foi mal escrito.</p>
            <div className="btns"><Link className="btn btn--primary" href="/pt">Ir para o início</Link></div>
          </div>
        </main>
      </body>
    </html>
  )
}
