'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LogoMark } from '@/components/LogoMark'
import { z } from 'zod'
import { ErrorNotice } from '@/components/admin/Notice'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { createBrowserSupabaseClient } from '@/lib/supabase'
import { supabaseConfig } from '@/lib/supabase-config'

const schema = z.object({
  email: z.string().trim().email('Escreva um email completo, como nome@exemplo.com.'),
  password: z.string().min(1, 'Escreva a palavra-passe.'),
})
type Values = z.infer<typeof schema>

function LoginForm() {
  const params = useSearchParams()
  const requested = params.get('callbackUrl')
  const destination = requested?.startsWith('/admin/') && !requested.startsWith('/admin/login') ? requested : '/admin/dashboard'
  const [error, setError] = useState(
    params.get('reason') === 'not-admin' ? 'Esta conta entrou, mas não está na lista de administradores. Falta acrescentar o email à tabela admin_users.' : ''
  )
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<Values>({ resolver: zodResolver(schema) })

  const submit = async (values: Values) => {
    setError('')
    const { error: failure } = await createBrowserSupabaseClient().auth.signInWithPassword(values)
    if (!failure) {
      // A full load, so that the server checks the new session before showing anything.
      window.location.assign(destination)
      return
    }
    setError(
      failure.code === 'invalid_credentials' ? 'O email ou a palavra-passe não estão certos.'
        : failure.code === 'email_not_confirmed' ? 'Este email ainda não foi confirmado no Supabase.'
          : failure.status === 429 ? 'Demasiadas tentativas. Espere uns minutos e tente outra vez.'
            : 'Não foi possível contactar o servidor. Verifique a ligação à internet e tente outra vez.'
    )
  }

  if (!supabaseConfig) {
    return (
      <div className="space-y-3 rounded-xl border bg-white p-8">
        <h2 className="text-lg font-bold">Falta ligar o Supabase</h2>
        <p>Preencha <code>NEXT_PUBLIC_SUPABASE_URL</code> e <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> no ficheiro <code>.env.local</code> e volte a arrancar o site. Os passos estão no README.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-5 rounded-xl border bg-white p-8">
      {error && <ErrorNotice message={error} />}
      <Input id="email" type="email" label="Email" autoComplete="username" spellCheck={false} error={errors.email?.message} {...register('email')} />
      <Input id="password" type="password" label="Palavra-passe" autoComplete="current-password" error={errors.password?.message} {...register('password')} />
      <Button type="submit" className="w-full" loading={isSubmitting || (isSubmitSuccessful && !error)}>Entrar</Button>
    </form>
  )
}

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-surface px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center gap-4">
          <LogoMark size={52} />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Painel do site</h1>
            <p className="text-gray-600">Pedidos, serviços e obras do site</p>
          </div>
        </div>
        <Suspense><LoginForm /></Suspense>
        <p className="mt-6"><Link href="/pt" className="inline-flex min-h-11 items-center underline underline-offset-4">Voltar ao site</Link></p>
      </div>
    </main>
  )
}
