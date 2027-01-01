import { NextResponse } from 'next/server'
import {
  fetchDocovedUpstream,
  getDocovedSearchConfig,
  isAllowedSameOriginRequest
} from '@/lib/docoved-search'
import type {
  DocovedSearchMeta,
  DocovedStarterSuggestion,
  DocovedStarterSuggestionKind,
  DocovedSuggestionsStatus
} from '@/app/[lang]/notes/search-utils'

const VALID_SUGGESTION_KINDS = new Set<DocovedStarterSuggestionKind>([
  'pinned',
  'recency',
  'hashtag_list',
  'synthesis',
  'archive_period',
  'origin_filter',
  'editions',
  'structured_lookup'
])

const VALID_SUGGESTIONS_STATUS = new Set<DocovedSuggestionsStatus>([
  'ready',
  'generating',
  'manual',
  'empty'
])

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' }

export async function GET(request: Request) {
  if (!isAllowedSameOriginRequest(request, false)) {
    return NextResponse.json(
      { error: 'Недопустимый источник запроса.' },
      { status: 403, headers: NO_STORE_HEADERS }
    )
  }

  const config = getDocovedSearchConfig()
  if (!config) {
    const body: DocovedSearchMeta = { configured: false, enabled: false }
    return NextResponse.json(body, { status: 200, headers: NO_STORE_HEADERS })
  }

  try {
    const upstream = await fetchDocovedUpstream(config, '/config', {
      method: 'GET',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(10_000)])
    })
    if (!upstream.ok) {
      return NextResponse.json(
        { configured: true, enabled: false },
        { status: 503, headers: NO_STORE_HEADERS }
      )
    }
    const raw = (await upstream.json()) as Record<string, unknown>
    const enabled = Boolean(raw.enabled)
    const rawFacets = raw.facets
    let facets: DocovedSearchMeta['facets'] | undefined
    if (rawFacets && typeof rawFacets === 'object' && !Array.isArray(rawFacets)) {
      const f = rawFacets as Record<string, unknown>
      const topHashtags = Array.isArray(f.topHashtags)
        ? f.topHashtags
            .filter(
              (item): item is { tag: string; count: number } =>
                Boolean(item) &&
                typeof item === 'object' &&
                typeof (item as Record<string, unknown>).tag === 'string' &&
                typeof (item as Record<string, unknown>).count === 'number'
            )
            .slice(0, 30)
        : []
      const dr =
        f.dateRange && typeof f.dateRange === 'object'
          ? (f.dateRange as Record<string, unknown>)
          : {}
      const oc =
        f.originCounts && typeof f.originCounts === 'object'
          ? (f.originCounts as Record<string, unknown>)
          : {}
      facets = {
        topHashtags,
        dateRange: {
          min: typeof dr.min === 'string' ? dr.min : null,
          max: typeof dr.max === 'string' ? dr.max : null
        },
        totalPosts: typeof f.totalPosts === 'number' ? f.totalPosts : 0,
        originCounts: {
          own: typeof oc.own === 'number' ? oc.own : 0,
          forward: typeof oc.forward === 'number' ? oc.forward : 0,
          digest: typeof oc.digest === 'number' ? oc.digest : 0,
          external: typeof oc.external === 'number' ? oc.external : 0
        }
      }
    }
    const rawSuggestions = Array.isArray(raw.starterSuggestions) ? raw.starterSuggestions : []
    const starterSuggestions: DocovedStarterSuggestion[] = []
    for (const item of rawSuggestions.slice(0, 20)) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue
      const rec = item as Record<string, unknown>
      const text = typeof rec.text === 'string' ? rec.text.trim() : ''
      const kind = rec.kind as DocovedStarterSuggestionKind
      if (!text || !VALID_SUGGESTION_KINDS.has(kind)) continue
      starterSuggestions.push({
        text: text.slice(0, 300),
        kind,
        pinned: Boolean(rec.pinned)
      })
    }
    const rawSugStatus = raw.suggestionsStatus as DocovedSuggestionsStatus
    const suggestionsStatus = VALID_SUGGESTIONS_STATUS.has(rawSugStatus)
      ? rawSugStatus
      : undefined
    const body: DocovedSearchMeta = {
      configured: true,
      enabled,
      title: typeof raw.title === 'string' ? raw.title : null,
      subtitle: typeof raw.subtitle === 'string' ? raw.subtitle : null,
      starterQuestions: Array.isArray(raw.starterQuestions)
        ? raw.starterQuestions.filter((v): v is string => typeof v === 'string').slice(0, 20)
        : [],
      ...(starterSuggestions.length > 0 ? { starterSuggestions } : {}),
      ...(suggestionsStatus ? { suggestionsStatus } : {}),
      ...(facets ? { facets } : {})
    }
    // Always no-store so edge caching never bypasses the same-origin check above.
    return NextResponse.json(body, { status: 200, headers: NO_STORE_HEADERS })
  } catch {
    return NextResponse.json(
      { configured: true, enabled: false },
      { status: 503, headers: NO_STORE_HEADERS }
    )
  }
}
