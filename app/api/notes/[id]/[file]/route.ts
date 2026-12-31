import { requestBloggy } from '@/lib/bloggy-notes'

export const dynamic = 'force-dynamic'

/** Only stream an attachment from this visible note. No arbitrary path, origin or headers. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const { id, file } = await params
  if (!/^[1-9]\d{0,9}$/.test(id) || !/^[a-f0-9]{64}$/.test(file)) return new Response(null, { status: 404 })
  const range = request.headers.get('range')
  try {
    const response = await requestBloggy('/' + id + '/' + file, {
      method: request.method, headers: range ? { Range: range } : {},
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(120000)])
    })
    if (![200,206,416].includes(response.status)) {
      return new Response(null, { status: [404,410].includes(response.status) ? 404 : 503 })
    }
    const headers = new Headers({
      'Cache-Control': 'private, no-store',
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
    return new Response(null, { status: 503 })
  }
}

export const HEAD = GET
