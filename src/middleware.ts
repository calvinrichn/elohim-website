import createMiddleware from 'next-intl/middleware'
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { locales, defaultLocale } from './i18n'
import { supabaseConfig } from './lib/supabase-config'

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
})

export default async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Keep the locale-free admin area outside next-intl and verify its cookie on the server.
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    // Without Supabase keys nobody can enter; the login page says what is missing.
    if (!supabaseConfig) {
      return pathname === '/admin/login' ? NextResponse.next({ request }) : NextResponse.redirect(new URL('/admin/login', request.url))
    }

    let response = NextResponse.next({ request })
    const supabase = createServerClient(
      supabaseConfig.url,
      supabaseConfig.key,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet, headers) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            response = NextResponse.next({ request })
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
            Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value))
          },
        },
      }
    )

    const { data, error } = await supabase.auth.getClaims()
    const authenticated = !error && Boolean(data?.claims)
    const loginRoute = pathname === '/admin/login'

    // Authentication alone is not administrator authorization. The admin_users table
    // uses public.is_admin() under RLS, so a non-admin receives no rows here.
    let isAdmin = false
    if (authenticated) {
      const { data: adminRows, error: adminError } = await supabase
        .from('admin_users')
        .select('id')
        .limit(1)
      isAdmin = !adminError && Boolean(adminRows?.length)
    }

    if ((!authenticated || !isAdmin) && !loginRoute) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.search = ''
      loginUrl.searchParams.set('callbackUrl', `${pathname}${request.nextUrl.search}`)
      if (authenticated && !isAdmin) loginUrl.searchParams.set('reason', 'not-admin')
      const redirect = NextResponse.redirect(loginUrl)
      response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
      for (const name of ['cache-control', 'expires', 'pragma']) {
        const value = response.headers.get(name)
        if (value) redirect.headers.set(name, value)
      }
      return redirect
    }

    if (isAdmin && loginRoute) {
      const dashboardUrl = request.nextUrl.clone()
      dashboardUrl.pathname = '/admin/dashboard'
      dashboardUrl.search = ''
      const redirect = NextResponse.redirect(dashboardUrl)
      response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
      for (const name of ['cache-control', 'expires', 'pragma']) {
        const value = response.headers.get(name)
        if (value) redirect.headers.set(name, value)
      }
      return redirect
    }

    response.headers.set('Cache-Control', 'private, no-store, max-age=0')
    response.headers.set('Pragma', 'no-cache')
    return response
  }

  // Locale-prefixed routes already carry their locale; passing them through the
  // intl redirect middleware can trap production requests on the same URL.
  if (locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    return NextResponse.next({ request })
  }

  return intlMiddleware(request)
}

export const config = {
  matcher: ['/', '/(pt|en)/:path*', '/admin/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
}
