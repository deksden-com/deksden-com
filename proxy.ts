import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { proxy as nextraLocalesProxy } from 'nextra/locales'

function requiredEnv(name: string, value: string | undefined): string {
  const trimmed = (value || '').trim()
  if (!trimmed) {
    throw new Error(`Missing environment variable: ${name}`)
  }
  return trimmed
}

function getSupabaseUrl(): string {
  return requiredEnv(
    'NEXT_PUBLIC_SUPABASE_URL',
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_DD_COM_URL
  )
}

function getSupabaseAnonKey(): string {
  return requiredEnv(
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_DD_COM_PUBLISHABLE_APIKEY
  )
}

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const pathname = request.nextUrl.pathname

  const isIsolatedPrivatePath =
    pathname === '/course' ||
    pathname.startsWith('/course/') ||
    pathname === '/offer' ||
    pathname.startsWith('/offer/') ||
    pathname === '/ai-pm' ||
    pathname.startsWith('/ai-pm/') ||
    pathname === '/ai-pm-kp' ||
    pathname.startsWith('/ai-pm-kp/')

  const isPublicStandalonePath =
    pathname === '/dd-eval' || pathname.startsWith('/dd-eval/')

  const evalLocaleAlias = pathname.match(/^\/(en|ru)(\/dd-eval(?:\/.*)?)$/)
  if (evalLocaleAlias) {
    const [, lang, targetPath] = evalLocaleAlias
    const nextUrl = request.nextUrl.clone()
    if (host === 'www.deksden.com') {
      nextUrl.host = 'deksden.com'
    }
    nextUrl.pathname = targetPath
    nextUrl.searchParams.set('lang', lang)
    return NextResponse.redirect(nextUrl, 307)
  }

  if (host === 'www.deksden.com') {
    const nextUrl = request.nextUrl.clone()
    nextUrl.host = 'deksden.com'
    const redirectResponse = NextResponse.redirect(nextUrl, 308)
    if (isIsolatedPrivatePath) {
      redirectResponse.headers.set(
        'X-Robots-Tag',
        'noindex, nofollow, noarchive'
      )
    }
    return redirectResponse
  }

  if (isIsolatedPrivatePath) {
    const privateResponse = NextResponse.next({ request })
    privateResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive')
    return privateResponse
  }

  if (isPublicStandalonePath) {
    const reqHeaders = new Headers(request.headers)
    const rawLang = request.nextUrl.searchParams.get('lang')?.trim().toLowerCase()
    if (rawLang === 'en' || rawLang === 'ru') {
      reqHeaders.set('x-dd-eval-query-lang', rawLang)
    } else {
      reqHeaders.delete('x-dd-eval-query-lang')
    }
    return NextResponse.next({ request: { headers: reqHeaders } })
  }

  const response =
    pathname === '/auth' || pathname.startsWith('/auth/')
      ? NextResponse.next({ request })
      : nextraLocalesProxy(request) || NextResponse.next({ request })

  const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        for (const cookie of cookiesToSet) {
          response.cookies.set(cookie.name, cookie.value, cookie.options)
        }
      }
    }
  })

  await supabase.auth.getUser()
  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|icon.svg|apple-icon.png|manifest|_pagefind|.*\\..*).*)'
  ]
}
