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

const RU_ABBREV_RE =
  /(^|[\s(«"'])(?:т\.\s*[дпенк]|см|др|пр|г|гг|в|вв|с|стр|рис|табл|№\d+)\./giu
const SENTENCE_END_BEFORE_TEXT_RE = /[.!?…][»"')\]*_~]*[ \t]+\S/u
const TRAILING_PUNCT_RE = /[.!?…:;,][»"')\]*_~]*$/u
const OPEN_PUNCT_RE = /[(\[—–-]$/u
const LINE_END_WS_RE = /^[ \t]*$/
const QUOTE_PREFIX_RE = /^(?:[ \t]*>[ \t]?)+/
const LIST_ITEM_PREFIX_RE = /^[ \t]*(?:[-*+•]|\d+[.)])[ \t]+/
const HEADING_PREFIX_RE = /^[ \t]*#{1,6}[ \t]+/
const INDENTED_CODE_RE = /^(?: {4}|\t)/

function matchCitationLinkAt(text: string, pos: number): number {
  if (text[pos] !== '[') return -1
  let i = pos + 1
  const d1 = text.charCodeAt(i)
  if (d1 < 49 || d1 > 57) return -1
  i += 1
  const d2 = text.charCodeAt(i)
  if (d2 >= 48 && d2 <= 57) i += 1
  if (text[i] !== ']') return -1
  i += 1
  if (text[i] === '(') {
    const urlStart = i + 1
    let j = urlStart
    while (j < text.length) {
      const ch = text[j]!
      if (ch === ')') return j > urlStart ? j + 1 : i
      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') return i
      j += 1
    }
    return i
  }
  return i
}

function splitInlineCodeSegments(line: string): Array<{ text: string; isCode: boolean }> {
  const segments: Array<{ text: string; isCode: boolean }> = []
  let proseStart = 0
  let i = 0
  while (i < line.length) {
    if (line[i] === '`') {
      let bs = 0
      for (let k = i - 1; k >= 0 && line[k] === '\\'; k -= 1) bs += 1
      if (bs % 2 === 1) {
        i += 1
        continue
      }
      let tickEnd = i
      while (tickEnd < line.length && line[tickEnd] === '`') tickEnd += 1
      const tickLen = tickEnd - i
      let j = tickEnd
      let closeStart = -1
      while (j < line.length) {
        if (line[j] === '`') {
          let cbs = 0
          for (let k = j - 1; k >= tickEnd && line[k] === '\\'; k -= 1) cbs += 1
          if (cbs % 2 === 1) {
            j += 1
            continue
          }
          let cEnd = j
          while (cEnd < line.length && line[cEnd] === '`') cEnd += 1
          if (cEnd - j === tickLen) {
            closeStart = j
            break
          }
          j = cEnd
        } else {
          j += 1
        }
      }
      if (closeStart !== -1) {
        if (i > proseStart) segments.push({ text: line.slice(proseStart, i), isCode: false })
        segments.push({ text: line.slice(i, closeStart + tickLen), isCode: true })
        i = closeStart + tickLen
        proseStart = i
        continue
      }
      i = tickEnd
      continue
    }
    i += 1
  }
  if (proseStart < line.length) segments.push({ text: line.slice(proseStart), isCode: false })
  return segments
}

function isLetterOrDigit(ch: string | undefined): boolean {
  return Boolean(ch && /[\p{L}\p{N}]/u.test(ch))
}

function hasEarlierSentenceBreak(prosePrefix: string): boolean {
  const masked = prosePrefix.replace(RU_ABBREV_RE, '$1_')
  return SENTENCE_END_BEFORE_TEXT_RE.test(masked)
}

function cleanCitationLine(line: string): string {
  if (!line.includes('.') || !line.includes('[')) return line
  const quoteMatch = QUOTE_PREFIX_RE.exec(line)
  const contentStart = quoteMatch ? quoteMatch[0].length : 0
  const afterQuote = line.slice(contentStart)
  const isListItem = LIST_ITEM_PREFIX_RE.test(afterQuote)
  const isHeading = HEADING_PREFIX_RE.test(afterQuote)
  if (contentStart === 0 && !isListItem && INDENTED_CODE_RE.test(line)) return line

  const segments = splitInlineCodeSegments(line)
  let out = ''
  let proseOut = ''
  for (let sIdx = 0; sIdx < segments.length; sIdx += 1) {
    const seg = segments[sIdx]!
    if (seg.isCode) {
      out += seg.text
      continue
    }
    const text = seg.text
    const isLastSeg = sIdx === segments.length - 1
    let i = 0
    let chunkStart = 0
    let segOut = ''
    let segProseOut = ''
    while (i < text.length) {
      if (text[i] !== '[') {
        i += 1
        continue
      }
      const firstEnd = matchCitationLinkAt(text, i)
      if (firstEnd === -1) {
        i += 1
        continue
      }
      let runEnd = firstEnd
      while (runEnd < text.length) {
        let p = runEnd
        while (p < text.length && (text[p] === ' ' || text[p] === '\t')) p += 1
        if (text[p] === ',') {
          p += 1
          while (p < text.length && (text[p] === ' ' || text[p] === '\t')) p += 1
        }
        const nextEnd = matchCitationLinkAt(text, p)
        if (nextEnd === -1) break
        runEnd = nextEnd
      }
      let dotPos = runEnd
      while (dotPos < text.length && (text[dotPos] === ' ' || text[dotPos] === '\t')) dotPos += 1
      const hasStandaloneDot =
        text[dotPos] === '.' &&
        text[dotPos + 1] !== '.' &&
        !isLetterOrDigit(text[dotPos + 1])
      if (!hasStandaloneDot) {
        i = runEnd
        continue
      }
      const beforeText = text.slice(chunkStart, i)
      segOut += beforeText
      segProseOut += beforeText
      const citeRun = text.slice(i, runEnd)
      const combinedOut = out + segOut
      const wsTrimmed = combinedOut.replace(/[ \t]+$/u, '')
      const leadingWs = combinedOut.slice(wsTrimmed.length)
      const combinedProse = (proseOut + segProseOut).replace(/[ \t]+$/u, '')
      const proseAfterQuote = combinedProse.slice(Math.min(contentStart, combinedProse.length))
      const bodyPrefix = isListItem
        ? proseAfterQuote.replace(LIST_ITEM_PREFIX_RE, '')
        : isHeading
          ? proseAfterQuote.replace(HEADING_PREFIX_RE, '')
          : proseAfterQuote
      const isLineEnd = isLastSeg && LINE_END_WS_RE.test(text.slice(dotPos + 1))

      if (!bodyPrefix || OPEN_PUNCT_RE.test(bodyPrefix)) {
        segOut += citeRun
        segProseOut += citeRun
      } else if (TRAILING_PUNCT_RE.test(wsTrimmed)) {
        segOut += citeRun
        segProseOut += citeRun
      } else if (isLineEnd && (isHeading || (isListItem && !hasEarlierSentenceBreak(bodyPrefix)))) {
        segOut += citeRun
        segProseOut += citeRun
      } else {
        const prefixLen = wsTrimmed.length
        if (prefixLen < out.length) {
          out = out.slice(0, prefixLen)
          segOut = `.${leadingWs || ' '}${citeRun}`
        } else {
          const segKeep = prefixLen - out.length
          segOut = `${segOut.slice(0, segKeep)}.${leadingWs || ' '}${citeRun}`
        }
        segProseOut = `${segProseOut.replace(/[ \t]+$/u, '')}.${leadingWs || ' '}${citeRun}`
      }
      i = dotPos + 1
      chunkStart = i
    }
    const tail = text.slice(chunkStart)
    segOut += tail
    segProseOut += tail
    out += segOut
    proseOut += segProseOut
  }
  return out
}

export function cleanCitationPunctuation(markdown: string): string {
  if (!markdown || !markdown.includes('.') || !markdown.includes('[')) return markdown
  const parts = markdown.split(/(\r?\n)/)
  let inFence: { ch: string; len: number } | null = null
  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i]!
    const fenceMatch = /^[ \t]{0,3}(`{3,}|~{3,})/.exec(line)
    if (fenceMatch) {
      const marker = fenceMatch[1]!
      if (!inFence) {
        inFence = { ch: marker[0]!, len: marker.length }
      } else if (
        marker[0] === inFence.ch &&
        marker.length >= inFence.len &&
        /^[ \t]*$/.test(line.slice(fenceMatch[0].length))
      ) {
        inFence = null
      }
      continue
    }
    if (!inFence) {
      parts[i] = cleanCitationLine(line)
    }
  }
  return parts.join('')
}
