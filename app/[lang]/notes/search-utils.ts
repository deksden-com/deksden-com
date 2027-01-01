export type DocovedOriginType = 'own' | 'forward' | 'digest' | 'external'
export type DocovedSortMode = 'relevance' | 'newest' | 'oldest'
export type DocovedOutcome =
  | 'direct_answer'
  | 'indirect_answer'
  | 'related_context_only'
  | 'not_found'

export type DocovedSearchFilters = {
  hashtags?: string[]
  dateFrom?: string
  dateTo?: string
  originTypes?: DocovedOriginType[]
  excludePromo?: boolean
  sortMode?: DocovedSortMode
}

export type DocovedDialogTurn = {
  role: 'user' | 'assistant'
  content: string
}

export type DocovedCitation = {
  title: string
  url: string
  excerpt: string
  publishedAt: string | null
  originType: DocovedOriginType
}

export type DocovedRelatedPost = {
  title: string
  url: string
  snippet: string
  publishedAt: string | null
  originType?: DocovedOriginType
  externalId?: string | null
}

export type DocovedAskResult = {
  answer: string
  outcome: DocovedOutcome
  citations: DocovedCitation[]
  relatedPosts: DocovedRelatedPost[]
  caveats: string[]
  engine: 'fast_rag'
  latencyMs: number
}

export type DocovedFacets = {
  topHashtags: { tag: string; count: number }[]
  dateRange: { min: string | null; max: string | null }
  totalPosts: number
  originCounts: {
    own: number
    forward: number
    digest: number
    external: number
  }
}

export type DocovedStarterSuggestionKind =
  | 'pinned'
  | 'recency'
  | 'hashtag_list'
  | 'synthesis'
  | 'archive_period'
  | 'origin_filter'
  | 'editions'
  | 'structured_lookup'

export type DocovedStarterSuggestion = {
  text: string
  kind: DocovedStarterSuggestionKind
  pinned?: boolean
}

export type DocovedSuggestionsStatus = 'ready' | 'generating' | 'manual' | 'empty'

export type DocovedSearchMeta = {
  configured: boolean
  enabled: boolean
  title?: string | null
  subtitle?: string | null
  starterQuestions?: string[]
  starterSuggestions?: DocovedStarterSuggestion[]
  suggestionsStatus?: DocovedSuggestionsStatus
  facets?: DocovedFacets
}

export function buildStarterPages(
  meta: DocovedSearchMeta | null,
  pageSize = 4
): DocovedStarterSuggestion[][] {
  if (!meta || !meta.enabled) return []
  const size = Math.max(1, Math.floor(pageSize))
  if (meta.suggestionsStatus === 'manual') {
    const manual = (meta.starterQuestions ?? [])
      .map((text) => text.trim())
      .filter(Boolean)
      .map((text) => ({ text, kind: 'pinned' as const, pinned: false }))
    const pages: DocovedStarterSuggestion[][] = []
    for (let i = 0; i < manual.length; i += size) {
      pages.push(manual.slice(i, i + size))
    }
    return pages
  }
  const source: DocovedStarterSuggestion[] =
    meta.starterSuggestions && meta.starterSuggestions.length > 0
      ? meta.starterSuggestions
      : meta.suggestionsStatus === 'generating' || meta.suggestionsStatus === 'empty'
        ? []
        : (meta.starterQuestions ?? [])
            .map((text) => text.trim())
            .filter(Boolean)
            .map((text) => ({ text, kind: 'pinned' as const, pinned: false }))
  if (source.length === 0) return []
  const pinned = source.filter((item) => item.pinned).slice(0, size)
  const remaining = source.filter((item) => !item.pinned)
  const autoSlots = size - pinned.length
  if (autoSlots <= 0 || remaining.length === 0) {
    return pinned.length > 0 ? [pinned] : []
  }
  const pages: DocovedStarterSuggestion[][] = []
  while (remaining.length > 0) {
    const pageAuto: DocovedStarterSuggestion[] = []
    const usedKinds = new Set<string>()
    for (let i = 0; i < remaining.length && pageAuto.length < autoSlots; ) {
      const cand = remaining[i]!
      if (!usedKinds.has(cand.kind)) {
        pageAuto.push(cand)
        usedKinds.add(cand.kind)
        remaining.splice(i, 1)
      } else {
        i += 1
      }
    }
    while (pageAuto.length < autoSlots && remaining.length > 0) {
      pageAuto.push(remaining.shift()!)
    }
    pages.push([...pinned, ...pageAuto])
  }
  return pages
}

export type ParsedSseEvent = {
  event: string
  data: string
}

const VALID_ORIGINS = new Set<DocovedOriginType>(['own', 'forward', 'digest', 'external'])
const VALID_SORT_MODES = new Set<DocovedSortMode>(['relevance', 'newest', 'oldest'])
const INTERNAL_HOSTS = new Set(['deksden.com', 'beta.deksden.com'])
const INTERNAL_NOTE_PATH_RE = /^\/ru\/notes\/([1-9]\d{0,9})$/
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/

export function isValidIsoCalendarDate(value: string): boolean {
  const match = ISO_DATE_RE.exec(value)
  if (!match) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  if (month < 1 || month > 12 || day < 1 || day > 31) return false
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

export function normalizeSearchHashtag(raw: string): string {
  return raw
    .normalize('NFC')
    .trim()
    .replace(/^#+/, '')
    .trim()
    .toLowerCase()
    .slice(0, 64)
}

export function normalizeSearchFilters(raw: unknown): {
  filters?: DocovedSearchFilters
  error?: string
} {
  if (raw === undefined || raw === null) return {}
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Некорректные фильтры поиска.' }
  }
  const obj = raw as Record<string, unknown>
  const out: DocovedSearchFilters = {}

  if (obj.hashtags !== undefined) {
    if (!Array.isArray(obj.hashtags)) return { error: 'Фильтр хештегов должен быть списком.' }
    const seen = new Set<string>()
    const cleaned: string[] = []
    for (const item of obj.hashtags) {
      if (typeof item !== 'string') return { error: 'Некорректный хештег.' }
      const tag = normalizeSearchHashtag(item)
      if (!tag) continue
      if (seen.has(tag)) continue
      seen.add(tag)
      cleaned.push(tag)
      if (cleaned.length > 5) return { error: 'Можно выбрать не более 5 хештегов.' }
    }
    if (cleaned.length > 0) out.hashtags = cleaned
  }

  if (obj.dateFrom !== undefined && obj.dateFrom !== '') {
    if (typeof obj.dateFrom !== 'string' || !isValidIsoCalendarDate(obj.dateFrom)) {
      return { error: 'Некорректная начальная дата.' }
    }
    out.dateFrom = obj.dateFrom
  }

  if (obj.dateTo !== undefined && obj.dateTo !== '') {
    if (typeof obj.dateTo !== 'string' || !isValidIsoCalendarDate(obj.dateTo)) {
      return { error: 'Некорректная конечная дата.' }
    }
    out.dateTo = obj.dateTo
  }

  if (out.dateFrom && out.dateTo && out.dateFrom > out.dateTo) {
    return { error: 'Начальная дата не может быть позже конечной.' }
  }

  if (obj.originTypes !== undefined) {
    if (!Array.isArray(obj.originTypes)) return { error: 'Некорректный фильтр источника.' }
    const seen = new Set<DocovedOriginType>()
    const cleaned: DocovedOriginType[] = []
    for (const item of obj.originTypes) {
      if (typeof item !== 'string' || !VALID_ORIGINS.has(item as DocovedOriginType)) {
        return { error: 'Неизвестный тип источника.' }
      }
      const typed = item as DocovedOriginType
      if (seen.has(typed)) continue
      seen.add(typed)
      cleaned.push(typed)
      if (cleaned.length > 4) return { error: 'Слишком много типов источника.' }
    }
    if (cleaned.length > 0) out.originTypes = cleaned
  }

  if (obj.excludePromo !== undefined) {
    if (typeof obj.excludePromo !== 'boolean') return { error: 'Некорректный флаг промо.' }
    out.excludePromo = obj.excludePromo
  }

  if (obj.sortMode !== undefined) {
    if (typeof obj.sortMode !== 'string' || !VALID_SORT_MODES.has(obj.sortMode as DocovedSortMode)) {
      return { error: 'Некорректная сортировка.' }
    }
    out.sortMode = obj.sortMode as DocovedSortMode
  }

  return Object.keys(out).length > 0 ? { filters: out } : {}
}

export function truncateDialogTurn(text: string, maxLen = 1000): string {
  const trimmed = text.trim()
  if (trimmed.length <= maxLen) return trimmed
  const sliced = trimmed.slice(0, maxLen)
  const lastSpace = sliced.lastIndexOf(' ')
  if (lastSpace > maxLen * 0.7) {
    return sliced.slice(0, lastSpace).trimEnd()
  }
  return sliced.trimEnd()
}

export function normalizeDialogHistory(raw: unknown): DocovedDialogTurn[] {
  if (!Array.isArray(raw)) return []
  const turns: DocovedDialogTurn[] = []
  for (const item of raw.slice(-6)) {
    if (!item || typeof item !== 'object') continue
    const rec = item as Record<string, unknown>
    const role = rec.role
    const content = typeof rec.content === 'string' ? truncateDialogTurn(rec.content, 1000) : ''
    if ((role === 'user' || role === 'assistant') && content.length > 0) {
      turns.push({ role, content })
    }
  }
  return turns
}

/**
 * Strictly allow internal `/ru/notes/<id>` paths and credential-free `https:` URLs.
 * Rejects protocol-relative `//`, `http:`, `javascript:`, `mailto:`, `tel:`, `data:`, control chars, backslashes.
 */
export function sanitizeSearchUrl(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null
  const trimmed = raw.trim()
  if (!trimmed || trimmed.length > 2048) return null
  if (/[\u0000-\u001f\u007f\\]/.test(trimmed)) return null
  if (trimmed.startsWith('//')) return null
  if (trimmed.startsWith('/')) {
    return INTERNAL_NOTE_PATH_RE.test(trimmed) ? trimmed : null
  }
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'https:') return null
    if (parsed.username || parsed.password) return null
    return parsed.toString()
  } catch {
    return null
  }
}

/**
 * Converts `https://deksden.com/ru/notes/<id>` (or beta) and `/ru/notes/<id>` into a clean internal route.
 */
export function toInternalNoteHref(raw: string | null | undefined): {
  internalPath: string | null
  noteId: string | null
  externalUrl: string | null
} {
  const safe = sanitizeSearchUrl(raw)
  if (!safe) return { internalPath: null, noteId: null, externalUrl: null }
  if (safe.startsWith('/')) {
    const match = INTERNAL_NOTE_PATH_RE.exec(safe)
    return {
      internalPath: match ? `/ru/notes/${match[1]}` : null,
      noteId: match?.[1] ?? null,
      externalUrl: null
    }
  }
  try {
    const parsed = new URL(safe)
    if (INTERNAL_HOSTS.has(parsed.hostname.toLowerCase()) && !parsed.port) {
      const match = INTERNAL_NOTE_PATH_RE.exec(parsed.pathname)
      if (match) {
        return {
          internalPath: `/ru/notes/${match[1]}`,
          noteId: match[1],
          externalUrl: null
        }
      }
    }
    return { internalPath: null, noteId: null, externalUrl: parsed.toString() }
  } catch {
    return { internalPath: null, noteId: null, externalUrl: null }
  }
}

export function formatExternalLinkLabel(url: string): string {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.toLowerCase()
    if (host === 't.me' || host.endsWith('.t.me')) return '↗ Telegram'
    return `↗ ${host.replace(/^www\./, '')}`
  } catch {
    return '↗ Источник'
  }
}

const OWN_TG_CHANNEL_SLUGS = new Set(['deksden_notes'])

export function extractNoteIdFromUrl(url: string | null | undefined): string | null {
  const safe = sanitizeSearchUrl(url)
  if (!safe) return null
  const info = toInternalNoteHref(safe)
  if (info.noteId) return info.noteId
  try {
    const parsed = new URL(safe)
    if (parsed.hostname.toLowerCase() === 't.me' && !parsed.port) {
      const parts = parsed.pathname.split('/').filter(Boolean)
      if (
        parts.length === 2 &&
        OWN_TG_CHANNEL_SLUGS.has(parts[0].toLowerCase()) &&
        /^[1-9]\d{0,9}$/.test(parts[1])
      ) {
        return parts[1]
      }
    }
  } catch {
    return null
  }
  return null
}

export function shiftIsoDateDays(anchorIso: string, deltaDays: number): string {
  const base = isValidIsoCalendarDate(anchorIso)
    ? anchorIso
    : new Date().toISOString().slice(0, 10)
  const [y, m, d] = base.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays))
  return dt.toISOString().slice(0, 10)
}

export function buildPeriodRange(
  preset: 'all' | '30d' | '90d' | '1y',
  anchorMaxDate: string | null | undefined
): { dateFrom?: string; dateTo?: string } {
  if (preset === 'all') return {}
  const maxDate =
    anchorMaxDate && isValidIsoCalendarDate(anchorMaxDate)
      ? anchorMaxDate
      : new Date().toISOString().slice(0, 10)
  const days = preset === '30d' ? -29 : preset === '90d' ? -89 : -364
  return {
    dateFrom: shiftIsoDateDays(maxDate, days),
    dateTo: maxDate
  }
}

export function hasActiveNonDefaultFilters(state: {
  hashtags: string[]
  dateFrom: string
  dateTo: string
  originFilter: 'all' | 'own' | 'forward'
  excludePromo: boolean
  sortMode: DocovedSortMode
}): boolean {
  return (
    state.hashtags.length > 0 ||
    Boolean(state.dateFrom) ||
    Boolean(state.dateTo) ||
    state.originFilter !== 'all' ||
    !state.excludePromo ||
    state.sortMode !== 'relevance'
  )
}

/**
 * Counts user-selected filters that differ from defaults (excludePromo defaults to ON,
 * so it only counts in the badge when disabled? No — badge counts active narrowing overrides
 * chosen by the user, while default promo hiding is shown plainly in the hint bar).
 */
export function countNarrowingFilters(state: {
  hashtags: string[]
  dateFrom: string
  dateTo: string
  originFilter: 'all' | 'own' | 'forward'
  excludePromo: boolean
}): number {
  let count = state.hashtags.length
  if (state.dateFrom || state.dateTo) count += 1
  if (state.originFilter !== 'all') count += 1
  return count
}

export function formatRuDateShort(iso: string | null | undefined): string | null {
  if (!iso) return null
  const dt = new Date(iso)
  if (Number.isNaN(dt.getTime())) return null
  return dt.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Europe/Moscow'
  })
}

/**
 * Incremental SSE parser handling CRLF/LF, chunk boundaries, comments (`: ping`), and multi-line `data:`.
 */
export function parseSseChunk(
  buffer: string,
  chunk: string
): { events: ParsedSseEvent[]; remainder: string } {
  const combined = (buffer + chunk).replace(/\r\n/g, '\n')
  const blocks = combined.split('\n\n')
  const remainder = blocks.pop() ?? ''
  const events: ParsedSseEvent[] = []
  for (const block of blocks) {
    if (!block.trim()) continue
    let event = 'message'
    const dataLines: string[] = []
    for (const line of block.split('\n')) {
      if (line.startsWith(':')) continue
      if (line.startsWith('event:')) {
        event = line.slice(6).trim() || 'message'
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).replace(/^ /, ''))
      }
    }
    if (dataLines.length > 0) {
      events.push({ event, data: dataLines.join('\n') })
    }
  }
  return { events, remainder }
}
