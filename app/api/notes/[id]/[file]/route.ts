import { requestBloggy } from '@/lib/bloggy-notes'

export const dynamic = 'force-dynamic'

const NO_STORE = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }

/** Only stream an attachment from this visible note. No arbitrary path, origin or headers. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const { id, file } = await params
  if (!/^[1-9]\d{0,9}$/.test(id) || !/^[a-f0-9]{64}$/.test(file)) return new Response(null, { status: 404, headers: NO_STORE })
  const searchParams = new URL(request.url).searchParams
  const thumb = searchParams.size === 1 && searchParams.get('thumb') === '1'
  if (searchParams.size > 0 && !thumb) return new Response(null, { status: 400, headers: NO_STORE })
  const range = thumb ? null : request.headers.get('range')
  try {
    const response = await requestBloggy('/' + id + '/' + file + (thumb ? '?thumb=1' : ''), {
      method: request.method, headers: range ? { Range: range } : {},
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(120000)])
    })
    if (![200,206,416].includes(response.status)) {
      await response.body?.cancel().catch(() => undefined)
      return new Response(null, { status: [404,410].includes(response.status) ? 404 : response.status === 422 ? 422 : 503, headers: NO_STORE })
    }
    const headers = new Headers({
      'Cache-Control': thumb && response.status === 200
        ? 'public, max-age=60, s-maxage=300, stale-while-revalidate=60'
        : 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'X-Robots-Tag': 'noindex'
    })
    for (const name of ['Content-Type','Content-Length','Content-Range','Accept-Ranges','Content-Disposition']) {
      const value = response.headers.get(name)
      if (value) headers.set(name, value)
    }
    return new Response(response.body, { status: response.status, headers })
  } catch {
    return new Response(null, { status: 503, headers: NO_STORE })
  }
}

export const HEAD = GET
