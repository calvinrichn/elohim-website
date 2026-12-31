'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building2, CircleHelp, ExternalLink, FolderOpen, Inbox, LogOut, Megaphone, Menu, MessageSquareQuote, Package, Scale, Settings, ShieldCheck, Tag, Type, Users, Wrench, X } from 'lucide-react'
import { LogoMark } from '@/components/LogoMark'
import { company } from '@/lib/content'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const navigation = [
  {
    title: 'Clientes',
    items: [
      { href: '/admin/dashboard', label: 'Por responder', icon: ShieldCheck },
      { href: '/admin/quotes', label: 'Todos os pedidos', icon: Inbox },
    ],
  },
  {
    title: 'Catálogo',
    items: [
      { href: '/admin/products', label: 'Produtos', icon: Package },
      { href: '/admin/prices', label: 'Preços', icon: Tag },
      { href: '/admin/services', label: 'Serviços', icon: Wrench },
      { href: '/admin/projects', label: 'Obras', icon: FolderOpen },
      { href: '/admin/spaces', label: 'Tipos de espaço', icon: Building2 },
    ],
  },
  {
    title: 'Site',
    items: [
      { href: '/admin/slides', label: 'Entrada e promoções', icon: Megaphone },
      { href: '/admin/texts', label: 'Textos', icon: Type },
      { href: '/admin/questions', label: 'Perguntas', icon: CircleHelp },
      { href: '/admin/testimonials', label: 'Testemunhos', icon: MessageSquareQuote },
      { href: '/admin/contacts', label: 'Contactos', icon: Users },
      { href: '/admin/legal', label: 'Termos e privacidade', icon: Scale },
      { href: '/admin/settings', label: 'Definições', icon: Settings },
    ],
  },
]

/** The middleware decides who may enter; this only draws the frame around the pages. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname === '/admin/login') return <>{children}</>
  return <AdminFrame pathname={pathname}>{children}</AdminFrame>
}

function AdminFrame({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  const [email, setEmail] = useState('')
  const [signOutFailed, setSignOutFailed] = useState(false)
  const [{ name, logo }, setBrand] = useState<{ name: string; logo: string | null }>({ name: company.name, logo: null })
  const menuRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const supabase = createBrowserSupabaseClient()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setEmail(session?.user.email ?? '')
      if (event === 'SIGNED_OUT') window.location.assign('/admin/login')
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => { menuRef.current?.close() }, [pathname])

  useEffect(() => {
    let active = true
    createBrowserSupabaseClient().from('site_settings').select('company_name,logo_url').maybeSingle().then(({ data }) => {
      if (active && data) setBrand({ name: data.company_name || company.name, logo: data.logo_url })
    })
    return () => { active = false }
  }, [])

  const signOut = async () => {
    const { error } = await createBrowserSupabaseClient().auth.signOut({ scope: 'local' })
    setSignOutFailed(Boolean(error))
  }

  const menu = (
    <>
      <nav aria-label="Painel" className="flex-1 overflow-y-auto p-4">
        {navigation.map((group) => (
          <div key={group.title} className="pb-3">
            <p className="px-3 pb-1 text-sm text-gray-600">{group.title}</p>
            <ul aria-label={group.title}>
              {group.items.map((item) => {
                const active = pathname.startsWith(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => menuRef.current?.close()}
                      className={cn('flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium', active ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100')}
                    >
                      <item.icon className="h-5 w-5" aria-hidden="true" />{item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <a href="/pt" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium text-gray-700 hover:bg-gray-100">
          <ExternalLink className="h-5 w-5" aria-hidden="true" />Ver o site
        </a>
      </nav>
      <div className="border-t p-4">
        <p className="truncate px-3 text-sm text-gray-600" title={email}>{email}</p>
        <button type="button" onClick={signOut} className="mt-1 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 font-medium text-gray-700 hover:bg-gray-100">
          <LogOut className="h-5 w-5" aria-hidden="true" />Sair
        </button>
        {signOutFailed && <p role="alert" className="px-3 text-sm text-red-700">Não foi possível sair. Tente outra vez.</p>}
      </div>
    </>
  )

  const brand = <span className="flex items-center gap-3 text-lg font-bold">{logo ? <Image src={logo} alt="" width={120} height={36} unoptimized className="h-9 w-auto max-w-28 object-contain" /> : <LogoMark size={36} />}<span className="min-w-0 truncate">{name}</span></span>

  return (
    <div className="min-h-dvh bg-surface text-primary lg:pl-60">
      <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r bg-white lg:flex">
        <div className="p-6 pb-2">{brand}</div>
        {menu}
      </aside>

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 lg:hidden">
        {brand}
        <button type="button" aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => menuRef.current?.showModal()} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-gray-100">
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </header>
      <dialog ref={menuRef} aria-label="Menu do painel" className="admin-dialog m-0 h-dvh overflow-y-auto max-h-none w-72 max-w-[85vw] flex-col bg-white p-0 open:flex" onClick={(event) => { if (event.target === event.currentTarget) menuRef.current?.close() }}>
        <div className="flex h-16 items-center justify-between px-4">
          {brand}
          <button type="button" aria-label="Fechar menu" onClick={() => menuRef.current?.close()} className="grid h-11 w-11 place-items-center rounded-lg hover:bg-gray-100"><X className="h-6 w-6" aria-hidden="true" /></button>
        </div>
        {menu}
      </dialog>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8">{children}</main>
    </div>
  )
}
