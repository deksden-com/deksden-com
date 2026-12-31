import 'server-only'
import { isIP } from 'node:net'

export type DocovedSearchConfig = {
  baseUrl: string
  channel: string
  apiKey: string
}

function parseDocovedOrigin(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null
  try {
    const parsed = new URL(trimmed)
    if (
      parsed.username ||
      parsed.password ||
      parsed.pathname !== '/' ||
      parsed.search ||
      parsed.hash
    ) {
      return null
    }
    if (parsed.protocol === 'https:') return parsed.origin
    if (
      process.env.NODE_ENV !== 'production' &&
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return parsed.origin
    }
    return null
  } catch {
    return null
  }
}

export function getDocovedSearchConfig(): DocovedSearchConfig | null {
  const rawBase = process.env.DOCOVED_SEARCH_BASE_URL ?? ''
  const channel = (process.env.DOCOVED_SEARCH_CHANNEL ?? '').trim()
  const apiKey = (process.env.DOCOVED_SEARCH_API_KEY ?? '').trim()
  if (!rawBase || !channel || !apiKey) return null
  const baseUrl = parseDocovedOrigin(rawBase)
  if (!baseUrl) return null
  if (!/^[a-z0-9][a-z0-9._-]{0,127}$/i.test(channel)) return null
  if (!apiKey.startsWith('dvk_')) return null
  return { baseUrl, channel, apiKey }
}

export function docovedSearchConfigured(): boolean {
  return Boolean(getDocovedSearchConfig())
}

/**
 * Validates browser Origin / Sec-Fetch-Site headers for same-origin API protection.
 * Rejects cross-site requests and requests missing both Origin and Sec-Fetch-Site on mutating routes.
 */
export function isAllowedSameOriginRequest(request: Request, requireHeader = false): boolean {
  const fetchSite = request.headers.get('sec-fetch-site')?.trim().toLowerCase() ?? ''
  if (fetchSite && fetchSite !== 'same-origin') {
    if (!( !requireHeader && fetchSite === 'none' )) {
      return false
    }
  }
  const originHeader = request.headers.get('origin')?.trim() ?? ''
  if (originHeader) {
    let originUrl: URL
    try {
      originUrl = new URL(originHeader)
    } catch {
      return false
    }
    const isLocal =
      process.env.NODE_ENV !== 'production' &&
      originUrl.protocol === 'http:' &&
      (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1')
    if (originUrl.protocol !== 'https:' && !isLocal) return false

    const rawHost =
      request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ||
      request.headers.get('host')?.trim() ||
      ''
    const expectedHosts = new Set<string>()
    if (rawHost) expectedHosts.add(rawHost.toLowerCase())
    const configuredSite = process.env.NEXT_PUBLIC_SITE_URL?.trim()
    if (configuredSite) {
      try {
        expectedHosts.add(new URL(configuredSite).host.toLowerCase())
      } catch {
        // Ignore malformed optional env
      }
    }
    if (!expectedHosts.has(originUrl.host.toLowerCase())) {
      return false
    }
    return true
  }
  if (requireHeader) {
    return fetchSite === 'same-origin'
  }
  return true
}

/**
 * Extracts a single validated client IP for forwarding to docoved-agent via `X-Docoved-Client-Ip`.
 * Only trusts `x-vercel-forwarded-for` on Vercel (`VERCEL === '1'`).
 * Enabling `trustClientIpHeader` on the docoved API key requires an edge proxy that strips spoofed headers.
 */
export function extractClientIp(request: Request): string | null {
  const candidates: [string | null, boolean][] = [
    [process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for') : null, false],
    [request.headers.get('x-real-ip'), false],
    [request.headers.get('x-forwarded-for'), true]
  ]
  for (const [raw, pickLast] of candidates) {
    if (!raw) continue
    const parts = raw
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean)
    const pick = pickLast ? parts[parts.length - 1] : parts[0]
    const cleaned = (pick ?? '').replace(/^::ffff:/i, '').split('%')[0] ?? ''
    if (cleaned && isIP(cleaned) !== 0) {
      return cleaned
    }
  }
  return null
}

export async function readBoundedJsonBody(
  request: Request,
  maxBytes = 16_384
): Promise<{ ok: true; value: unknown } | { ok: false; status: number; message: string }> {
  const declared = request.headers.get('content-length')
  if (declared) {
    const parsedLen = Number(declared)
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      return { ok: false, status: 413, message: 'Запрос слишком большой.' }
    }
  }
  if (!request.body) {
    return { ok: false, status: 400, message: 'Пустое тело запроса.' }
  }
  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined)
        return { ok: false, status: 413, message: 'Запрос слишком большой.' }
      }
      chunks.push(value)
    }
  } catch {
    return { ok: false, status: 400, message: 'Не удалось прочитать тело запроса.' }
  }
  const merged = new Uint8Array(total)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }
  const text = new TextDecoder().decode(merged)
  try {
    return { ok: true, value: JSON.parse(text) }
  } catch {
    return { ok: false, status: 400, message: 'Некорректный JSON.' }
  }
}

export async function fetchDocovedUpstream(
  config: DocovedSearchConfig,
  path: '/config' | '/ask',
  init: RequestInit
): Promise<Response> {
  const headers = new Headers(init.headers)
  headers.set('Authorization', `Bearer ${config.apiKey}`)
  const url = `${config.baseUrl}/api/public/v1/channels/${encodeURIComponent(config.channel)}${path}`
  return fetch(url, {
    ...init,
    headers,
    cache: 'no-store',
    redirect: 'error'
  })
}
