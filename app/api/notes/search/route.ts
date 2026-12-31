import { NextResponse } from 'next/server'
import {
  extractClientIp,
  fetchDocovedUpstream,
  getDocovedSearchConfig,
  isAllowedSameOriginRequest,
  readBoundedJsonBody
} from '@/lib/docoved-search'
import {
  normalizeDialogHistory,
  normalizeSearchFilters
} from '@/app/[lang]/notes/search-utils'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 60

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' }
const MAX_BODY_BYTES = 16_384

export async function POST(request: Request) {
  if (!isAllowedSameOriginRequest(request, true)) {
    return NextResponse.json(
      { error: 'Недопустимый источник запроса.' },
      { status: 403, headers: NO_STORE_HEADERS }
    )
  }

  const config = getDocovedSearchConfig()
  if (!config) {
    return NextResponse.json(
      { error: 'Поиск временно не настроен.' },
      { status: 503, headers: NO_STORE_HEADERS }
    )
  }

  const bodyResult = await readBoundedJsonBody(request, MAX_BODY_BYTES)
  if (!bodyResult.ok) {
    return NextResponse.json(
      { error: bodyResult.message },
      { status: bodyResult.status, headers: NO_STORE_HEADERS }
    )
  }

  if (!bodyResult.value || typeof bodyResult.value !== 'object' || Array.isArray(bodyResult.value)) {
    return NextResponse.json(
      { error: 'Некорректный формат запроса.' },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }
  const input = bodyResult.value as Record<string, unknown>
  const question = typeof input.question === 'string' ? input.question.trim() : ''
  if (!question) {
    return NextResponse.json(
      { error: 'Введите вопрос для поиска.' },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }
  if (question.length > 1000) {
    return NextResponse.json(
      { error: 'Вопрос слишком длинный (максимум 1000 символов).' },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const normalizedFilters = normalizeSearchFilters(input.filters)
  if (normalizedFilters.error) {
    return NextResponse.json(
      { error: normalizedFilters.error },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const dialogHistory = normalizeDialogHistory(input.dialogHistory)
  const idempotencyKey =
    typeof input.idempotencyKey === 'string' &&
    input.idempotencyKey.trim().length >= 1 &&
    input.idempotencyKey.trim().length <= 128
      ? input.idempotencyKey.trim()
      : undefined

  const payload = {
    question,
    ...(dialogHistory.length > 0 ? { dialogHistory } : {}),
    ...(normalizedFilters.filters ? { filters: normalizedFilters.filters } : {}),
    ...(idempotencyKey ? { idempotencyKey } : {}),
    stream: true
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'text/event-stream'
  }
  const clientIp = extractClientIp(request)
  if (clientIp) {
    headers['X-Docoved-Client-Ip'] = clientIp
  }

  const upstreamAbort = new AbortController()
  const onClientAbort = () => upstreamAbort.abort()
  request.signal.addEventListener('abort', onClientAbort, { once: true })
  const timeoutTimer = setTimeout(() => upstreamAbort.abort(new Error('UPSTREAM_TIMEOUT')), 55_000)

  let upstream: Response
  try {
    upstream = await fetchDocovedUpstream(config, '/ask', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: upstreamAbort.signal
    })
  } catch {
    clearTimeout(timeoutTimer)
    request.signal.removeEventListener('abort', onClientAbort)
    return NextResponse.json(
      { error: 'Не удалось связаться с поиском. Попробуйте ещё раз.' },
      { status: 503, headers: NO_STORE_HEADERS }
    )
  }

  if (!upstream.ok) {
    clearTimeout(timeoutTimer)
    request.signal.removeEventListener('abort', onClientAbort)
    const outHeaders = new Headers(NO_STORE_HEADERS)
    if (upstream.status === 401 || upstream.status === 403) {
      return NextResponse.json(
        { error: 'Поиск временно недоступен. Попробуйте позже.' },
        { status: 503, headers: outHeaders }
      )
    }
    const retryAfter = upstream.headers.get('retry-after')
    if (retryAfter && upstream.status === 429) {
      outHeaders.set('Retry-After', retryAfter)
    }
    let message = 'Поиск временно недоступен. Попробуйте позже.'
    if (upstream.status === 429) {
      message = 'Слишком много запросов. Подождите немного и повторите.'
    } else if (upstream.status === 400) {
      message = 'Проверьте формулировку запроса и фильтры.'
    }
    try {
      const errJson = (await upstream.json()) as {
        error?: { message?: unknown }
        message?: unknown
      }
      const upstreamMsg =
        typeof errJson?.error?.message === 'string'
          ? errJson.error.message
          : typeof errJson?.message === 'string'
            ? errJson.message
            : null
      if (upstreamMsg && upstream.status >= 400 && upstream.status < 500) {
        message = upstreamMsg
      }
    } catch {
      // Keep default safe message
    }
    return NextResponse.json({ error: message }, { status: upstream.status, headers: outHeaders })
  }

  const sseHeaders = {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-store, no-transform',
    'X-Accel-Buffering': 'no',
    'Content-Encoding': 'identity'
  }

  // Upstream returns JSON on idempotency cache hits even when `stream: true`.
  const upstreamType = (upstream.headers.get('content-type') ?? '').toLowerCase()
  if (upstreamType.includes('application/json')) {
    try {
      const jsonText = await upstream.text()
      const ssePayload = `event: done\ndata: ${jsonText}\n\n`
      return new Response(ssePayload, { status: 200, headers: sseHeaders })
    } finally {
      clearTimeout(timeoutTimer)
      request.signal.removeEventListener('abort', onClientAbort)
    }
  }

  if (!upstream.body) {
    clearTimeout(timeoutTimer)
    request.signal.removeEventListener('abort', onClientAbort)
    return NextResponse.json(
      { error: 'Пустой ответ от поиска.' },
      { status: 502, headers: NO_STORE_HEADERS }
    )
  }

  const encoder = new TextEncoder()
  const upstreamReader = upstream.body.getReader()
  const passthrough = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        while (true) {
          const { done, value } = await upstreamReader.read()
          if (done) break
          controller.enqueue(value)
        }
        controller.close()
      } catch {
        if (!request.signal.aborted) {
          const isTimeout =
            upstreamAbort.signal.aborted &&
            upstreamAbort.signal.reason instanceof Error &&
            upstreamAbort.signal.reason.message === 'UPSTREAM_TIMEOUT'
          const msg = isTimeout
            ? 'Превышено время ожидания ответа. Попробуйте повторить запрос.'
            : 'Соединение с поиском прервано. Попробуйте ещё раз.'
          try {
            controller.enqueue(
              encoder.encode(`event: error\ndata: ${JSON.stringify({ code: isTimeout ? 'TIMEOUT' : 'STREAM_ERROR', message: msg })}\n\n`)
            )
            controller.close()
          } catch {
            // Stream already closed
          }
        }
      } finally {
        clearTimeout(timeoutTimer)
        request.signal.removeEventListener('abort', onClientAbort)
        upstreamReader.releaseLock()
      }
    },
    cancel() {
      clearTimeout(timeoutTimer)
      request.signal.removeEventListener('abort', onClientAbort)
      upstreamAbort.abort()
      void upstreamReader.cancel().catch(() => undefined)
    }
  })

  return new Response(passthrough, { status: 200, headers: sseHeaders })
}
