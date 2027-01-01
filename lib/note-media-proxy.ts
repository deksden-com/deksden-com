const NO_STORE = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }
const THUMB_RETRY_DELAY_MS = 500

export type NoteMediaFetcher = (path: string, init: RequestInit) => Promise<Response>

function waitWithAbort(ms: number, signal: AbortSignal): Promise<void> {
  if (signal.aborted) return Promise.reject(signal.reason ?? new Error('aborted'))
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer)
      reject(signal.reason ?? new Error('aborted'))
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    signal.addEventListener('abort', onAbort, { once: true })
  })
}

/** Only stream an attachment from this visible note. No arbitrary path, origin or headers. */
export async function proxyNoteMedia(
  request: Request,
  params: { id: string; file: string },
  fetcher: NoteMediaFetcher,
  options?: { retryDelayMs?: number }
): Promise<Response> {
  const { id, file } = params
  if (!/^[1-9]\d{0,9}$/.test(id) || !/^[a-f0-9]{64}$/.test(file)) return new Response(null, { status: 404, headers: NO_STORE })
  const searchParams = new URL(request.url).searchParams
  const thumb = searchParams.size === 1 && searchParams.get('thumb') === '1'
  if (searchParams.size > 0 && !thumb) return new Response(null, { status: 400, headers: NO_STORE })
  const range = thumb ? null : request.headers.get('range')
  const retryDelayMs = options?.retryDelayMs ?? THUMB_RETRY_DELAY_MS
  try {
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(120000)])
    const path = '/' + id + '/' + file + (thumb ? '?thumb=1' : '')
    const init: RequestInit = { method: request.method, headers: range ? { Range: range } : {}, signal }
    let response = await fetcher(path, init)
    const retryAfterRaw = response.headers.get('retry-after')
    const retryAfterSec = retryAfterRaw === null ? 0 : Number(retryAfterRaw)
    const retryable503 = response.status === 503 && Number.isFinite(retryAfterSec) && retryAfterSec <= 5
    if (thumb && retryable503) {
      await response.body?.cancel().catch(() => undefined)
      await waitWithAbort(retryDelayMs, signal)
      response = await fetcher(path, init)
    }
    if (![200,206,416].includes(response.status)) {
      await response.body?.cancel().catch(() => undefined)
      const outStatus = [404,410].includes(response.status) ? 404 : response.status === 422 ? 422 : 503
      const retryAfter = outStatus === 503 ? response.headers.get('retry-after') : null
      const errHeaders = retryAfter && /^\d{1,4}$/.test(retryAfter)
        ? { ...NO_STORE, 'Retry-After': retryAfter }
        : NO_STORE
      return new Response(null, { status: outStatus, headers: errHeaders })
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
