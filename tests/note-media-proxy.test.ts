import assert from 'node:assert/strict'
import test from 'node:test'
import { proxyNoteMedia } from '../lib/note-media-proxy.ts'

const VALID_ID = '1707'
const VALID_FILE = 'a'.repeat(64)
const PUBLIC_CACHE = 'public, max-age=60, s-maxage=300, stale-while-revalidate=60'
const NO_STORE = 'private, no-store'

function makeRequest(query = '', init?: RequestInit) {
  return new Request(`https://deksden.com/api/notes/${VALID_ID}/${VALID_FILE}${query}`, init)
}

function trackedBody(text = 'body') {
  let cancelled = false
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text))
    },
    cancel() {
      cancelled = true
    },
  })
  return { stream, isCancelled: () => cancelled }
}

test('rejects invalid id and file params with 404 no-store without calling fetcher', async () => {
  let calls = 0
  const fetcher = async () => {
    calls += 1
    return new Response('unexpected')
  }
  const cases = [
    { id: '0', file: VALID_FILE },
    { id: 'abc', file: VALID_FILE },
    { id: '12345678901', file: VALID_FILE },
    { id: VALID_ID, file: 'abc' },
    { id: VALID_ID, file: 'A'.repeat(64) },
    { id: VALID_ID, file: '../' + 'a'.repeat(61) },
  ]
  for (const params of cases) {
    const res = await proxyNoteMedia(makeRequest('?thumb=1'), params, fetcher)
    assert.equal(res.status, 404)
    assert.equal(res.headers.get('cache-control'), NO_STORE)
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  }
  assert.equal(calls, 0)
})

test('rejects disallowed query parameters with 400 no-store without calling fetcher', async () => {
  let calls = 0
  const fetcher = async () => {
    calls += 1
    return new Response('unexpected')
  }
  for (const query of ['?thumb=2', '?thumb=1&r=1', '?foo=1']) {
    const res = await proxyNoteMedia(makeRequest(query), { id: VALID_ID, file: VALID_FILE }, fetcher)
    assert.equal(res.status, 400)
    assert.equal(res.headers.get('cache-control'), NO_STORE)
  }
  assert.equal(calls, 0)
})

test('GET ?thumb=1 returns public cache headers, security headers, and strips Range', async () => {
  const seen: Array<{ path: string; init: RequestInit }> = []
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1', { headers: { Range: 'bytes=0-9' } }),
    { id: VALID_ID, file: VALID_FILE },
    async (path, init) => {
      seen.push({ path, init })
      return new Response('webp-bytes', {
        status: 200,
        headers: {
          'Content-Type': 'image/webp',
          'Content-Length': '10',
          'Content-Disposition': 'inline; filename="thumb.webp"',
          'Set-Cookie': 'should-be-stripped=1',
        },
      })
    }
  )
  assert.equal(res.status, 200)
  assert.equal(seen.length, 1)
  assert.equal(seen[0]!.path, `/${VALID_ID}/${VALID_FILE}?thumb=1`)
  assert.equal(new Headers(seen[0]!.init.headers).get('range'), null)
  assert.equal(res.headers.get('cache-control'), PUBLIC_CACHE)
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff')
  assert.equal(res.headers.get('content-security-policy'), "default-src 'none'; sandbox")
  assert.equal(res.headers.get('x-robots-tag'), 'noindex')
  assert.equal(res.headers.get('content-type'), 'image/webp')
  assert.equal(res.headers.get('content-length'), '10')
  assert.equal(res.headers.get('content-disposition'), 'inline; filename="thumb.webp"')
  assert.equal(res.headers.get('set-cookie'), null)
  assert.equal(await res.text(), 'webp-bytes')
})

test('HEAD ?thumb=1 forwards HEAD method and preserves public cache headers', async () => {
  let seenMethod = ''
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1', { method: 'HEAD' }),
    { id: VALID_ID, file: VALID_FILE },
    async (_path, init) => {
      seenMethod = init.method ?? ''
      return new Response(null, { status: 200, headers: { 'Content-Type': 'image/webp', 'Content-Length': '42' } })
    }
  )
  assert.equal(seenMethod, 'HEAD')
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), PUBLIC_CACHE)
  assert.equal(res.headers.get('content-length'), '42')
})

test('full attachment 206 forwards Range and keeps private no-store cache headers', async () => {
  let seenPath = ''
  let seenRange: string | null = null
  const res = await proxyNoteMedia(
    makeRequest('', { headers: { Range: 'bytes=0-9' } }),
    { id: VALID_ID, file: VALID_FILE },
    async (path, init) => {
      seenPath = path
      seenRange = new Headers(init.headers).get('range')
      return new Response('0123456789', {
        status: 206,
        headers: {
          'Content-Type': 'video/mp4',
          'Content-Range': 'bytes 0-9/100',
          'Accept-Ranges': 'bytes',
        },
      })
    }
  )
  assert.equal(seenPath, `/${VALID_ID}/${VALID_FILE}`)
  assert.equal(seenRange, 'bytes=0-9')
  assert.equal(res.status, 206)
  assert.equal(res.headers.get('cache-control'), NO_STORE)
  assert.equal(res.headers.get('content-range'), 'bytes 0-9/100')
  assert.equal(res.headers.get('accept-ranges'), 'bytes')
  assert.equal(await res.text(), '0123456789')
})

test('retries ?thumb=1 once on 503 with Retry-After: 5 and cancels first body', async () => {
  const first = trackedBody('busy')
  let calls = 0
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      if (calls === 1) return new Response(first.stream, { status: 503, headers: { 'Retry-After': '5' } })
      return new Response('ok-webp', { status: 200, headers: { 'Content-Type': 'image/webp' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 2)
  assert.equal(first.isCancelled(), true)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), PUBLIC_CACHE)
  assert.equal(await res.text(), 'ok-webp')
})

test('retries ?thumb=1 once on 503 without Retry-After header', async () => {
  let calls = 0
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      if (calls === 1) return new Response(null, { status: 503 })
      return new Response('ok-webp', { status: 200, headers: { 'Content-Type': 'image/webp' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 2)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), PUBLIC_CACHE)
})

test('stops after one retry on persistent 503, cancels both bodies, and forwards Retry-After', async () => {
  const first = trackedBody('busy-1')
  const second = trackedBody('busy-2')
  let calls = 0
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      const body = calls === 1 ? first.stream : second.stream
      return new Response(body, { status: 503, headers: { 'Retry-After': '5' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 2)
  assert.equal(first.isCancelled(), true)
  assert.equal(second.isCancelled(), true)
  assert.equal(res.status, 503)
  assert.equal(res.body, null)
  assert.equal(res.headers.get('cache-control'), NO_STORE)
  assert.equal(res.headers.get('retry-after'), '5')
})

test('does not retry 503 with Retry-After > 5 or HTTP-date Retry-After', async () => {
  const longBody = trackedBody('long')
  let calls = 0
  const longRes = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      return new Response(longBody.stream, { status: 503, headers: { 'Retry-After': '60' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 1)
  assert.equal(longBody.isCancelled(), true)
  assert.equal(longRes.status, 503)
  assert.equal(longRes.headers.get('cache-control'), NO_STORE)
  assert.equal(longRes.headers.get('retry-after'), '60')

  calls = 0
  const dateRes = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      return new Response(null, { status: 503, headers: { 'Retry-After': 'Wed, 21 Oct 2015 07:28:00 GMT' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 1)
  assert.equal(dateRes.status, 503)
  assert.equal(dateRes.headers.get('retry-after'), null)
})

test('does not retry non-thumb 503 or permanent 404/410/422 statuses', async () => {
  let calls = 0
  const full503 = await proxyNoteMedia(
    makeRequest(''),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      calls += 1
      return new Response(null, { status: 503, headers: { 'Retry-After': '5' } })
    },
    { retryDelayMs: 5 }
  )
  assert.equal(calls, 1)
  assert.equal(full503.status, 503)
  assert.equal(full503.headers.get('retry-after'), '5')

  for (const [upstream, expected] of [[404, 404], [410, 404], [422, 422]] as const) {
    calls = 0
    const res = await proxyNoteMedia(
      makeRequest('?thumb=1'),
      { id: VALID_ID, file: VALID_FILE },
      async () => {
        calls += 1
        return new Response(null, { status: upstream, headers: { 'Retry-After': '5' } })
      },
      { retryDelayMs: 5 }
    )
    assert.equal(calls, 1)
    assert.equal(res.status, expected)
    assert.equal(res.headers.get('cache-control'), NO_STORE)
    assert.equal(res.headers.get('retry-after'), null)
  }
})

test('aborts cleanly during retry delay without second upstream call', async () => {
  const first = trackedBody('busy')
  const controller = new AbortController()
  let calls = 0
  const start = performance.now()
  const timer = setTimeout(() => controller.abort(), 20)
  try {
    const res = await proxyNoteMedia(
      makeRequest('?thumb=1', { signal: controller.signal }),
      { id: VALID_ID, file: VALID_FILE },
      async () => {
        calls += 1
        return new Response(first.stream, { status: 503, headers: { 'Retry-After': '5' } })
      },
      { retryDelayMs: 2000 }
    )
    const elapsed = performance.now() - start
    assert.equal(res.status, 503)
    assert.equal(res.body, null)
    assert.equal(res.headers.get('cache-control'), NO_STORE)
    assert.equal(calls, 1)
    assert.equal(first.isCancelled(), true)
    assert.ok(elapsed < 1000, `expected early abort, took ${elapsed.toFixed(1)}ms`)
  } finally {
    clearTimeout(timer)
  }
})

test('returns 503 no-store when fetcher throws network error', async () => {
  const res = await proxyNoteMedia(
    makeRequest('?thumb=1'),
    { id: VALID_ID, file: VALID_FILE },
    async () => {
      throw new TypeError('fetch failed')
    }
  )
  assert.equal(res.status, 503)
  assert.equal(res.headers.get('cache-control'), NO_STORE)
})
