export type BloggyFetchInit = RequestInit & {
  next?: {
    revalidate?: number | false
    tags?: string[]
  }
}

/**
 * Build fetch options for Bloggy mirror requests.
 * Never pass both `cache: 'no-store'` and `next.revalidate` (Next.js treats that as a conflict).
 */
export function buildBloggyFetchInit(key: string, init?: BloggyFetchInit): BloggyFetchInit {
  const { next, cache: initCache, headers: initHeaders, signal: initSignal, ...rest } = init ?? {}
  const headers = new Headers(initHeaders)
  headers.set('Authorization', 'Bearer ' + key)

  const hasRevalidate = next?.revalidate !== undefined
  const base: BloggyFetchInit = {
    ...rest,
    headers,
    redirect: 'error',
    signal: initSignal ?? AbortSignal.timeout(12000)
  }

  if (hasRevalidate) {
    base.next = next
  } else {
    base.cache = initCache ?? 'no-store'
    if (next) base.next = next
  }

  return base
}
