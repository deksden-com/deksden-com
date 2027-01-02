'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { NoteSummary } from '@/lib/note-format'
import NoteLink from './note-link'
import {
  buildPeriodRange,
  buildStarterPages,
  cleanCitationPunctuation,
  countNarrowingFilters,
  extractNoteIdFromUrl,
  formatExternalLinkLabel,
  formatRuDateShort,
  hasActiveNonDefaultFilters,
  normalizeSearchHashtag,
  parseSseChunk,
  sanitizeSearchUrl,
  toInternalNoteHref,
  truncateDialogTurn,
  type DocovedAskResult,
  type DocovedCitation,
  type DocovedDialogTurn,
  type DocovedOriginType,
  type DocovedOutcome,
  type DocovedRelatedPost,
  type DocovedSearchFilters,
  type DocovedSearchMeta,
  type DocovedSortMode
} from './search-utils'

type Props = {
  initialTag?: string
}

type PeriodPreset = 'all' | '30d' | '90d' | '1y' | 'custom'
type OriginFilter = 'all' | 'own' | 'forward'

type DisplayExchange = {
  question: string
  answer: string
  outcome: DocovedOutcome | null
  citations: DocovedCitation[]
  relatedPosts: DocovedRelatedPost[]
  caveats: string[]
  latencyMs: number | null
  filtersUsed: DocovedSearchFilters | null
  priorTurnsUsed: DocovedDialogTurn[]
}

const OUTCOME_LABELS: Record<DocovedOutcome, string> = {
  direct_answer: 'Ответ по заметкам',
  indirect_answer: 'Косвенный ответ',
  related_context_only: 'Только смежный контекст',
  not_found: 'Ничего не найдено'
}

const ORIGIN_LABELS: Record<DocovedOriginType, string> = {
  own: 'авторская',
  forward: 'репост',
  digest: 'дайджест',
  external: 'внешняя'
}

function buildSearchPreview(
  url: string,
  title: string,
  snippet: string,
  publishedAt: string | null
): NoteSummary | null {
  const noteId = extractNoteIdFromUrl(url)
  if (!noteId || !/^[1-9]\d{0,9}$/.test(noteId)) return null
  const cleanTitle = title.trim()
  if (!cleanTitle) return null
  const safeDate = publishedAt ?? ''
  return {
    id: Number(noteId),
    title: cleanTitle,
    excerpt: snippet,
    publishedAt: safeDate,
    updatedAt: safeDate
  }
}

function renderSafeLink(url: string, label: string, className?: string, preview?: NoteSummary | null) {
  const info = toInternalNoteHref(url)
  if (info.internalPath) {
    return (
      <NoteLink className={className} href={info.internalPath} preview={preview}>
        {label}
      </NoteLink>
    )
  }
  if (info.externalUrl) {
    return (
      <a className={className} href={info.externalUrl} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    )
  }
  return <span className={className}>{label}</span>
}

function SourceRow({
  index,
  title,
  url,
  snippet,
  publishedAt,
  originType
}: {
  index?: number
  title: string
  url: string
  snippet: string
  publishedAt: string | null
  originType?: DocovedOriginType
}) {
  const info = toInternalNoteHref(url)
  const noteId = extractNoteIdFromUrl(url)
  const dateLabel = formatRuDateShort(publishedAt)
  const extLabel = info.externalUrl ? formatExternalLinkLabel(info.externalUrl) : null
  const preview = buildSearchPreview(url, title, snippet, publishedAt)

  return (
    <li className="dd-search-source-item">
      <div className="dd-search-source-head">
        <span className="dd-search-source-title-wrap">
          {index !== undefined && <span className="dd-search-source-idx">[{index}]</span>}
          {renderSafeLink(url, title, 'dd-search-source-title', preview)}
        </span>
        <span className="dd-search-source-badges">
          {noteId && <span className="dd-search-source-meta">№{noteId}</span>}
          {dateLabel && <span className="dd-search-source-meta">{dateLabel}</span>}
          {originType === 'forward' && (
            <span className="dd-search-chip-muted">{ORIGIN_LABELS.forward}</span>
          )}
          {extLabel && info.externalUrl && (
            <a
              className="dd-search-source-ext"
              href={info.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {extLabel}
            </a>
          )}
        </span>
      </div>
      {snippet && <p className="dd-search-source-snippet">{snippet}</p>}
    </li>
  )
}

export default function NotesSearch({ initialTag = '' }: Props) {
  const initialNormalized = initialTag ? normalizeSearchHashtag(initialTag) : ''

  const [meta, setMeta] = useState<DocovedSearchMeta | null>(null)
  const [query, setQuery] = useState('')
  const [followUp, setFollowUp] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(Boolean(initialNormalized))
  const [showAllTags, setShowAllTags] = useState(false)

  const [hashtags, setHashtags] = useState<string[]>(initialNormalized ? [initialNormalized] : [])
  const [tagInput, setTagInput] = useState('')
  const [periodPreset, setPeriodPreset] = useState<PeriodPreset>('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [originFilter, setOriginFilter] = useState<OriginFilter>('all')
  const [excludePromo, setExcludePromo] = useState(true)
  const [sortMode, setSortMode] = useState<DocovedSortMode>('relevance')

  const [history, setHistory] = useState<DocovedDialogTurn[]>([])
  const [exchange, setExchange] = useState<DisplayExchange | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [starterPageOffset, setStarterPageOffset] = useState<number | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const inFlightRef = useRef(false)
  const mountedRef = useRef(true)
  const prevInitialTagRef = useRef(initialNormalized)
  const metaFetchedAtRef = useRef(0)
  const metaLastAttemptAtRef = useRef(0)
  const metaAbortRef = useRef<AbortController | null>(null)
  const metaInFlightRef = useRef(false)
  const generatingRefetchDoneRef = useRef(false)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      abortRef.current?.abort()
      abortRef.current = null
      inFlightRef.current = false
    }
  }, [])

  useEffect(() => {
    if (prevInitialTagRef.current !== initialNormalized) {
      prevInitialTagRef.current = initialNormalized
      abortRef.current?.abort()
      abortRef.current = null
      inFlightRef.current = false
      setLoading(false)
      setError(null)
      setExchange(null)
      setHistory([])
      setHashtags(initialNormalized ? [initialNormalized] : [])
      if (initialNormalized) setFiltersOpen(true)
    }
  }, [initialNormalized])

  useEffect(() => {
    const META_STALE_MS = 5 * 60_000
    const META_RETRY_COOLDOWN_MS = 30_000
    const fetchMeta = (force = false) => {
      const now = Date.now()
      if (!force && now - metaFetchedAtRef.current < META_STALE_MS) return
      if (!force && now - metaLastAttemptAtRef.current < META_RETRY_COOLDOWN_MS) return
      if (metaInFlightRef.current) return
      metaLastAttemptAtRef.current = now
      const controller = new AbortController()
      metaAbortRef.current = controller
      metaInFlightRef.current = true
      fetch('/api/notes/search/meta', { cache: 'no-store', signal: controller.signal })
        .then(async (res) => {
          if (!res.ok) return null
          return (await res.json()) as DocovedSearchMeta
        })
        .then((data) => {
          if (mountedRef.current && metaAbortRef.current === controller && data) {
            setMeta(data)
            metaFetchedAtRef.current = Date.now()
            if (!data.configured || !data.enabled) {
              abortRef.current?.abort()
            }
          }
        })
        .catch(() => {
          if (mountedRef.current && metaAbortRef.current === controller && force) {
            setMeta(null)
          }
        })
        .finally(() => {
          if (metaAbortRef.current === controller) {
            metaAbortRef.current = null
            metaInFlightRef.current = false
          }
        })
    }

    fetchMeta(true)

    const onVisibility = () => {
      if (document.visibilityState === 'visible') fetchMeta(false)
    }
    const onFocus = () => {
      if (document.visibilityState === 'visible') fetchMeta(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('focus', onFocus)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('focus', onFocus)
      metaAbortRef.current?.abort()
      metaAbortRef.current = null
      metaInFlightRef.current = false
    }
  }, [])

  // Single quiet background retry when server is generating the first auto-suggestions pool.
  useEffect(() => {
    if (meta?.suggestionsStatus !== 'generating' || generatingRefetchDoneRef.current) return
    const controller = new AbortController()
    const timer = setTimeout(() => {
      if (!mountedRef.current || controller.signal.aborted || generatingRefetchDoneRef.current) return
      generatingRefetchDoneRef.current = true
      fetch('/api/notes/search/meta', { cache: 'no-store', signal: controller.signal })
        .then(async (res) => (res.ok ? ((await res.json()) as DocovedSearchMeta) : null))
        .then((data) => {
          if (mountedRef.current && data) {
            setMeta(data)
            metaFetchedAtRef.current = Date.now()
            if (!data.configured || !data.enabled) {
              abortRef.current?.abort()
            }
          }
        })
        .catch(() => undefined)
    }, 8_000)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [meta?.suggestionsStatus])

  const isDisabled = Boolean(meta && (!meta.configured || !meta.enabled))

  useEffect(() => {
    if (isDisabled) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName?.toLowerCase()
      const isEditable =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(target?.isContentEditable)

      if (event.key === '/' && !isEditable && inputRef.current) {
        event.preventDefault()
        inputRef.current.focus()
        inputRef.current.select()
        return
      }

      if (event.key === 'Escape') {
        if (document.querySelector('.yarl__root')) return
        if (inFlightRef.current) {
          event.preventDefault()
          abortRef.current?.abort()
          return
        }
        if (filtersOpen && document.activeElement !== inputRef.current) {
          setFiltersOpen(false)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [filtersOpen, isDisabled])

  const starterPages = useMemo(() => buildStarterPages(meta, 4), [meta])
  useEffect(() => {
    if (starterPages.length > 1 && starterPageOffset === null) {
      setStarterPageOffset(Math.floor(Date.now() / (6 * 3_600_000)) % starterPages.length)
    }
  }, [starterPages.length, starterPageOffset])
  const starters =
    starterPages.length > 0
      ? starterPages[(starterPageOffset ?? 0) % starterPages.length]!
      : []

  const topTags = meta?.facets?.topHashtags ?? []
  const maxFacetDate = meta?.facets?.dateRange?.max ?? null
  const totalPosts = meta?.facets?.totalPosts ?? null

  const activeCount = countNarrowingFilters({
    hashtags,
    dateFrom,
    dateTo,
    originFilter,
    excludePromo
  })
  const hasNonDefault = hasActiveNonDefaultFilters({
    hashtags,
    dateFrom,
    dateTo,
    originFilter,
    excludePromo,
    sortMode
  })

  function buildPayloadFilters(overrideUnfiltered = false): DocovedSearchFilters | undefined {
    if (overrideUnfiltered) {
      return { excludePromo: false }
    }
    const f: DocovedSearchFilters = {}
    if (hashtags.length > 0) f.hashtags = hashtags
    if (dateFrom) f.dateFrom = dateFrom
    if (dateTo) f.dateTo = dateTo
    if (originFilter !== 'all') f.originTypes = [originFilter]
    if (excludePromo) f.excludePromo = true
    else f.excludePromo = false
    if (sortMode !== 'relevance') f.sortMode = sortMode
    return Object.keys(f).length > 0 ? f : undefined
  }

  function applyPeriodPreset(preset: PeriodPreset) {
    setPeriodPreset(preset)
    if (preset === 'custom') return
    if (preset === 'all') {
      setDateFrom('')
      setDateTo('')
      return
    }
    const range = buildPeriodRange(preset, maxFacetDate)
    setDateFrom(range.dateFrom ?? '')
    setDateTo(range.dateTo ?? '')
  }

  function toggleHashtag(rawTag: string) {
    const tag = normalizeSearchHashtag(rawTag)
    if (!tag) return
    setHashtags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag)
      if (prev.length >= 5) return prev
      return [...prev, tag]
    })
  }

  function commitTagInput() {
    const tag = normalizeSearchHashtag(tagInput)
    if (!tag) return
    setHashtags((prev) => {
      if (prev.includes(tag) || prev.length >= 5) return prev
      return [...prev, tag]
    })
    setTagInput('')
  }

  function resetFilters(disablePromoFilter = false) {
    setHashtags([])
    setTagInput('')
    setPeriodPreset('all')
    setDateFrom('')
    setDateTo('')
    setOriginFilter('all')
    setExcludePromo(!disablePromoFilter)
    setSortMode('relevance')
  }

  function resetAll() {
    abortRef.current?.abort()
    abortRef.current = null
    inFlightRef.current = false
    setLoading(false)
    setError(null)
    setExchange(null)
    setHistory([])
    setFollowUp('')
  }

  async function runSearch(
    rawQuestion: string,
    opts?: {
      isFollowUp?: boolean
      unfiltered?: boolean
      replayPriorTurns?: DocovedDialogTurn[]
      allowPreempt?: boolean
    }
  ) {
    const q = rawQuestion.trim()
    if (!q) return
    if (inFlightRef.current && !opts?.allowPreempt) return
    if (dateFrom && dateTo && dateFrom > dateTo && !opts?.unfiltered) {
      setError('Начальная дата не может быть позже конечной.')
      return
    }

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    inFlightRef.current = true
    const isCurrent = () =>
      mountedRef.current && abortRef.current === controller && !controller.signal.aborted

    const priorTurns = opts?.replayPriorTurns
      ? opts.replayPriorTurns.slice(-6)
      : opts?.isFollowUp
        ? history.slice(-6)
        : []
    const filters = buildPayloadFilters(Boolean(opts?.unfiltered))

    // Never keep stale history from a prior top-level topic if this search fails or is aborted.
    if (!opts?.isFollowUp && !opts?.replayPriorTurns) {
      setHistory([])
    }

    setLoading(true)
    setError(null)
    setExchange({
      question: q,
      answer: '',
      outcome: null,
      citations: [],
      relatedPosts: [],
      caveats: [],
      latencyMs: null,
      filtersUsed: filters ?? null,
      priorTurnsUsed: priorTurns
    })
    if (opts?.isFollowUp) setFollowUp('')
    else setQuery(q)

    let streamedAnswer = ''
    let finishedPayload: DocovedAskResult | null = null
    let streamError: string | null = null
    let reader: ReadableStreamDefaultReader<Uint8Array> | null = null

    try {
      const response = await fetch('/api/notes/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream'
        },
        body: JSON.stringify({
          question: q.slice(0, 1000),
          ...(priorTurns.length > 0 ? { dialogHistory: priorTurns } : {}),
          ...(filters ? { filters } : {}),
          stream: true
        }),
        signal: controller.signal
      })

      if (!isCurrent()) return

      if (!response.ok) {
        let msg = 'Поиск временно недоступен. Попробуйте позже.'
        try {
          const json = (await response.json()) as { error?: unknown }
          if (typeof json.error === 'string' && json.error.trim()) msg = json.error.trim()
        } catch {
          // keep default message
        }
        if (!isCurrent()) return
        setError(msg)
        setExchange(null)
        return
      }

      if (!response.body) {
        setError('Пустой ответ от сервера поиска.')
        setExchange(null)
        return
      }

      reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      const handleEvent = (eventName: string, rawData: string) => {
        if (!isCurrent()) return
        try {
          const parsed = JSON.parse(rawData) as Record<string, unknown>
          if (eventName === 'sources' && Array.isArray(parsed.relatedPosts)) {
            const posts = parsed.relatedPosts as DocovedRelatedPost[]
            setExchange((prev) => (prev ? { ...prev, relatedPosts: posts } : prev))
          } else if (eventName === 'delta' && typeof parsed.text === 'string') {
            streamedAnswer += parsed.text
            const nextText = streamedAnswer
            setExchange((prev) => (prev ? { ...prev, answer: nextText } : prev))
          } else if (eventName === 'done') {
            const done = parsed as unknown as DocovedAskResult
            finishedPayload = done
            streamedAnswer = done.answer || streamedAnswer
            setExchange((prev) =>
              prev
                ? {
                    ...prev,
                    answer: done.answer || prev.answer,
                    outcome: done.outcome,
                    citations: Array.isArray(done.citations) ? done.citations : [],
                    relatedPosts: Array.isArray(done.relatedPosts) ? done.relatedPosts : prev.relatedPosts,
                    caveats: Array.isArray(done.caveats) ? done.caveats : [],
                    latencyMs: typeof done.latencyMs === 'number' ? done.latencyMs : null
                  }
                : prev
            )
          } else if (eventName === 'error') {
            streamError =
              typeof parsed.message === 'string'
                ? parsed.message
                : 'Не удалось завершить ответ.'
          }
        } catch {
          // Ignore malformed event chunk
        }
      }

      while (true) {
        const { done, value } = await reader.read()
        if (!isCurrent()) break
        if (done) break
        const decoded = decoder.decode(value, { stream: true })
        const step = parseSseChunk(buffer, decoded)
        buffer = step.remainder
        for (const ev of step.events) {
          handleEvent(ev.event, ev.data)
        }
      }
      if (isCurrent()) {
        const tail = decoder.decode()
        if (buffer || tail) {
          const finalStep = parseSseChunk(buffer + tail, '\n\n')
          for (const ev of finalStep.events) {
            handleEvent(ev.event, ev.data)
          }
        }
        if (streamError) {
          setError(streamError)
        } else if (finishedPayload || streamedAnswer) {
          const assistantText = truncateDialogTurn(
            cleanCitationPunctuation(
              (finishedPayload as DocovedAskResult | null)?.answer || streamedAnswer
            ),
            1000
          )
          const userText = truncateDialogTurn(q, 1000)
          setHistory(
            [
              ...priorTurns,
              { role: 'user' as const, content: userText },
              ...(assistantText ? [{ role: 'assistant' as const, content: assistantText }] : [])
            ].slice(-6)
          )
        }
      }
    } catch (err) {
      if (!mountedRef.current || abortRef.current !== controller) return
      if ((err as { name?: string })?.name === 'AbortError') {
        if (!streamedAnswer) {
          setExchange(null)
        }
        return
      }
      setError('Соединение прервано. Попробуйте повторить запрос.')
    } finally {
      if (reader) {
        if (controller.signal.aborted) {
          await reader.cancel().catch(() => undefined)
        }
        try {
          reader.releaseLock()
        } catch {
          // already released
        }
      }
      if (abortRef.current === controller) {
        abortRef.current = null
        inFlightRef.current = false
        if (mountedRef.current) setLoading(false)
      }
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (inFlightRef.current) return
    void runSearch(query)
  }

  function onFollowUpSubmit(event: FormEvent) {
    event.preventDefault()
    if (inFlightRef.current) return
    void runSearch(followUp, { isFollowUp: true })
  }

  const dedupedExtraRelated = useMemo(() => {
    if (!exchange) return []
    const rowKey = (item: { url: string; externalId?: string | null }) => {
      const noteId = extractNoteIdFromUrl(item.url)
      if (noteId) return `note:${noteId}`
      if (item.externalId) return `ext:${item.externalId}`
      return `url:${sanitizeSearchUrl(item.url) ?? item.url}`
    }
    const citedKeys = new Set(exchange.citations.map((c) => rowKey(c)))
    return exchange.relatedPosts.filter((r) => !citedKeys.has(rowKey(r)))
  }, [exchange])

  if (isDisabled) {
    return null
  }

  const hadExplicitFilters = Boolean(
    exchange?.filtersUsed &&
      (exchange.filtersUsed.hashtags?.length ||
        exchange.filtersUsed.dateFrom ||
        exchange.filtersUsed.dateTo ||
        exchange.filtersUsed.originTypes?.length)
  )
  const hadPromoHiddenOnly = Boolean(
    !hadExplicitFilters && exchange?.filtersUsed?.excludePromo === true
  )

  const showRetryUnfiltered = Boolean(
    !loading &&
      exchange &&
      (hadExplicitFilters || hadPromoHiddenOnly) &&
      (exchange.outcome === 'not_found' ||
        exchange.outcome === 'related_context_only' ||
        (exchange.outcome !== null && exchange.citations.length === 0))
  )

  const visibleTags = showAllTags ? topTags : topTags.slice(0, 12)

  return (
    <section className="dd-search not-prose" aria-label="Поиск по заметкам">
      <form className="dd-search-bar" onSubmit={onSubmit}>
        <svg className="dd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <label className="dd-search-sr" htmlFor="dd-notes-search-input">
          Вопрос по архиву заметок
        </label>
        <input
          ref={inputRef}
          id="dd-notes-search-input"
          className="dd-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Спросить по заметкам…"
          maxLength={1000}
          autoComplete="off"
        />
        {!query && <kbd className="dd-search-kbd" aria-hidden="true">/</kbd>}
        <div className="dd-search-actions">
          <button
            type="button"
            className={'dd-search-filter-btn' + (filtersOpen ? ' open' : '') + (activeCount > 0 ? ' has-active' : '')}
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="12" r="2" />
              <circle cx="18" cy="17" r="2" />
            </svg>
            <span>Фильтры</span>
            {activeCount > 0 && <span className="dd-search-filter-badge">{activeCount}</span>}
          </button>
          {loading ? (
            <button
              type="button"
              className="dd-search-submit is-stop"
              onClick={() => abortRef.current?.abort()}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="4" width="8" height="8" rx="1.5" fill="currentColor" /></svg>
              <span>Стоп</span>
            </button>
          ) : (
            <button
              type="submit"
              className="dd-search-submit"
              disabled={!query.trim()}
            >
              <span>Найти</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          )}
        </div>
      </form>

      <div className="dd-search-hint">
        <span>
          {totalPosts !== null ? `${totalPosts.toLocaleString('ru-RU')} в индексе` : 'Поиск по архиву'}
          {excludePromo ? ' · без промо' : ' · включая промо'}
        </span>
        {hasNonDefault && (
          <button
            type="button"
            className="dd-search-link-btn"
            onClick={() => resetFilters(false)}
          >
            Сбросить фильтры
          </button>
        )}
      </div>

      {hashtags.length > 0 && !filtersOpen && (
        <div className="dd-tags dd-search-active-tags" aria-label="Активные хештеги">
          {hashtags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="dd-tag selected"
              onClick={() => toggleHashtag(tag)}
              title="Убрать хештег"
            >
              #{tag} ×
            </button>
          ))}
        </div>
      )}

      {filtersOpen && (
        <div className="dd-search-filters">
          <div className="dd-search-filter-row">
            <span className="dd-search-filter-label">Период</span>
            <div className="dd-search-pills">
              {(
                [
                  ['all', 'Всё время'],
                  ['30d', '30 дней'],
                  ['90d', '90 дней'],
                  ['1y', 'Год'],
                  ['custom', 'Даты']
                ] as [PeriodPreset, string][]
              ).map(([preset, label]) => (
                <button
                  key={preset}
                  type="button"
                  aria-pressed={periodPreset === preset}
                  className={'dd-tag' + (periodPreset === preset ? ' selected' : '')}
                  onClick={() => applyPeriodPreset(preset)}
                >
                  {label}
                </button>
              ))}
            </div>
            {(periodPreset === 'custom' || dateFrom || dateTo) && (
              <div className="dd-search-dates">
                <input
                  type="date"
                  className="dd-search-date-input"
                  aria-label="Дата с"
                  value={dateFrom}
                  onChange={(e) => {
                    setPeriodPreset('custom')
                    setDateFrom(e.target.value)
                  }}
                />
                <span className="dd-search-date-sep">—</span>
                <input
                  type="date"
                  className="dd-search-date-input"
                  aria-label="Дата по"
                  value={dateTo}
                  onChange={(e) => {
                    setPeriodPreset('custom')
                    setDateTo(e.target.value)
                  }}
                />
              </div>
            )}
          </div>

          <div className="dd-search-filter-row">
            <span className="dd-search-filter-label">Источник</span>
            <div className="dd-search-pills">
              {(
                [
                  ['all', 'Все'],
                  ['own', 'Авторские'],
                  ['forward', 'Репосты']
                ] as [OriginFilter, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={originFilter === value}
                  className={'dd-tag' + (originFilter === value ? ' selected' : '')}
                  onClick={() => setOriginFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="dd-search-check">
              <input
                type="checkbox"
                checked={excludePromo}
                onChange={(e) => setExcludePromo(e.target.checked)}
              />
              Скрыть промо
            </label>

            <label className="dd-search-sort">
              <span>Сортировка</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as DocovedSortMode)}
              >
                <option value="relevance">По релевантности</option>
                <option value="newest">Сначала новые</option>
                <option value="oldest">Сначала старые</option>
              </select>
            </label>
          </div>

          <div className="dd-search-filter-row dd-search-filter-col">
            <span className="dd-search-filter-label">Хештеги (до 5)</span>
            {hashtags.length > 0 && (
              <div className="dd-tags">
                {hashtags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="dd-tag selected"
                    onClick={() => toggleHashtag(tag)}
                  >
                    #{tag} ×
                  </button>
                ))}
              </div>
            )}
            <div className="dd-search-tag-adder">
              <input
                type="text"
                className="dd-search-tag-input"
                aria-label="Добавить хештег"
                placeholder="#добавить_тег"
                value={tagInput}
                maxLength={65}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault()
                    commitTagInput()
                  }
                }}
              />
              <button
                type="button"
                className="dd-search-btn"
                aria-label="Добавить указанный хештег"
                onClick={commitTagInput}
                disabled={!tagInput.trim() || hashtags.length >= 5}
              >
                +
              </button>
            </div>
            {visibleTags.length > 0 && (
              <div className="dd-tags">
                {visibleTags.map((t) => {
                  const selected = hashtags.includes(t.tag)
                  return (
                    <button
                      key={t.tag}
                      type="button"
                      aria-pressed={selected}
                      className={'dd-tag' + (selected ? ' selected' : '')}
                      disabled={!selected && hashtags.length >= 5}
                      onClick={() => toggleHashtag(t.tag)}
                    >
                      #{t.tag} <span className="dd-search-tag-count">{t.count}</span>
                    </button>
                  )
                })}
                {topTags.length > 12 && (
                  <button
                    type="button"
                    className="dd-search-link-btn"
                    onClick={() => setShowAllTags((v) => !v)}
                  >
                    {showAllTags ? 'Свернуть' : `Ещё ${topTags.length - 12}`}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {!exchange && !error && starters.length > 0 && (
        <div className="dd-search-starters" aria-label="Примеры запросов">
          {starters.map((s, idx) => (
            <button
              key={`${s.text}-${idx}`}
              type="button"
              className="dd-search-starter"
              onClick={() => {
                setQuery(s.text)
                void runSearch(s.text)
              }}
            >
              {s.text}
            </button>
          ))}
          {starterPages.length > 1 && (
            <button
              type="button"
              className="dd-search-starter dd-search-starter-refresh"
              title="Другие примеры"
              aria-label="Показать другие примеры запросов"
              onClick={() =>
                setStarterPageOffset((prev) => ((prev ?? 0) + 1) % starterPages.length)
              }
            >
              ↻
            </button>
          )}
        </div>
      )}

      {error && (
        <div className="dd-search-error" role="alert">
          {error}
        </div>
      )}

      {exchange && (
        <div className="dd-search-result">
          <div className="dd-search-result-head">
            <div className="dd-search-result-status">
              <strong aria-live="polite">
                {loading
                  ? 'Ищу и собираю ответ…'
                  : exchange.outcome
                    ? (OUTCOME_LABELS[exchange.outcome] ?? 'Ответ')
                    : 'Ответ'}
              </strong>
              {exchange.latencyMs !== null && (
                <span className="dd-search-source-meta">
                  {(exchange.latencyMs / 1000).toFixed(1)} с
                </span>
              )}
            </div>
            <button type="button" className="dd-search-link-btn" onClick={resetAll}>
              Новый поиск
            </button>
          </div>

          <div className="dd-search-query-echo">{exchange.question}</div>

          {exchange.answer && (
            <div className="dd-search-markdown">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                disallowedElements={['img']}
                unwrapDisallowed
                urlTransform={(url) => sanitizeSearchUrl(url) ?? ''}
                components={{
                  a: ({ href, children }) => {
                    const safe = sanitizeSearchUrl(href)
                    if (!safe) return <span>{children}</span>
                    const rawLabel =
                      typeof children === 'string'
                        ? children.trim()
                        : Array.isArray(children) && children.every((c) => typeof c === 'string')
                          ? children.join('').trim()
                          : ''
                    const info = toInternalNoteHref(safe)
                    const safeNoteId = extractNoteIdFromUrl(safe)
                    const matchesSafeUrl = (candidateUrl: string) =>
                      safeNoteId
                        ? extractNoteIdFromUrl(candidateUrl) === safeNoteId
                        : sanitizeSearchUrl(candidateUrl) === safe
                    const citeMatch = /^([1-9]\d?)$/.exec(rawLabel)
                    if (citeMatch) {
                      const num = Number(citeMatch[1])
                      const byIdx = num >= 1 ? exchange.citations[num - 1] : undefined
                      const citeMatchByUrl =
                        byIdx && matchesSafeUrl(byIdx.url)
                          ? byIdx
                          : exchange.citations.find((c) => matchesSafeUrl(c.url))
                      const relatedMatch = !citeMatchByUrl
                        ? exchange.relatedPosts.find((r) => matchesSafeUrl(r.url))
                        : undefined
                      const isVerifiedCite =
                        Boolean(citeMatchByUrl) ||
                        (exchange.citations.length === 0 && Boolean(relatedMatch))
                      if (isVerifiedCite) {
                        const matchedTitle = (citeMatchByUrl?.title ?? relatedMatch?.title ?? '').trim()
                        const tooltip = matchedTitle || `Источник ${num}`
                        const ariaLabel = matchedTitle
                          ? `Источник ${num}: ${matchedTitle}`
                          : `Источник ${num}`
                        if (info.internalPath) {
                          const citePreview = buildSearchPreview(
                            safe,
                            matchedTitle,
                            citeMatchByUrl?.excerpt ?? relatedMatch?.snippet ?? '',
                            citeMatchByUrl?.publishedAt ?? relatedMatch?.publishedAt ?? null
                          )
                          return (
                            <NoteLink
                              className="dd-search-cite"
                              href={info.internalPath}
                              preview={citePreview}
                              title={tooltip}
                              aria-label={ariaLabel}
                            >
                              {num}
                            </NoteLink>
                          )
                        }
                        return (
                          <a
                            className="dd-search-cite"
                            href={safe}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={tooltip}
                            aria-label={ariaLabel}
                          >
                            {num}
                          </a>
                        )
                      }
                    }
                    if (info.internalPath) {
                      const matchedCite = exchange.citations.find((c) => matchesSafeUrl(c.url))
                      const matchedRel = !matchedCite
                        ? exchange.relatedPosts.find((r) => matchesSafeUrl(r.url))
                        : undefined
                      const inlinePreview = buildSearchPreview(
                        safe,
                        matchedCite?.title ?? matchedRel?.title ?? '',
                        matchedCite?.excerpt ?? matchedRel?.snippet ?? '',
                        matchedCite?.publishedAt ?? matchedRel?.publishedAt ?? null
                      )
                      return (
                        <NoteLink href={info.internalPath} preview={inlinePreview}>
                          {children}
                        </NoteLink>
                      )
                    }
                    return (
                      <a href={safe} target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    )
                  }
                }}
              >
                {cleanCitationPunctuation(exchange.answer)}
              </ReactMarkdown>
            </div>
          )}

          {loading && !exchange.answer && (
            <p className="dd-search-loading">Анализирую найденные заметки…</p>
          )}

          {exchange.caveats.length > 0 && (
            <ul className="dd-search-caveats">
              {exchange.caveats.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          )}

          {showRetryUnfiltered && (
            <div className="dd-search-retry-bar">
              <span>
                {hadPromoHiddenOnly
                  ? 'Промо-посты были скрыты.'
                  : 'Поиск выполнялся с активными фильтрами.'}
              </span>
              <button
                type="button"
                className="dd-search-btn"
                onClick={() => {
                  if (hadPromoHiddenOnly) {
                    setExcludePromo(false)
                  } else {
                    resetFilters(true)
                  }
                  void runSearch(exchange.question, {
                    unfiltered: true,
                    replayPriorTurns: exchange.priorTurnsUsed
                  })
                }}
              >
                {hadPromoHiddenOnly ? 'Повторить включая промо' : 'Повторить без фильтров'}
              </button>
            </div>
          )}

          {exchange.citations.length > 0 && (
            <div className="dd-search-sources">
              <div className="dd-search-sources-title">Источники ({exchange.citations.length})</div>
              <ul className="dd-search-source-list">
                {exchange.citations.map((c, i) => (
                  <SourceRow
                    key={`${c.url}-${i}`}
                    index={i + 1}
                    title={c.title}
                    url={c.url}
                    snippet={c.excerpt}
                    publishedAt={c.publishedAt}
                    originType={c.originType}
                  />
                ))}
              </ul>
            </div>
          )}

          {exchange.citations.length === 0 && exchange.relatedPosts.length > 0 && (
            <div className="dd-search-sources">
              <div className="dd-search-sources-title">
                Найденные заметки ({exchange.relatedPosts.length})
              </div>
              <ul className="dd-search-source-list">
                {exchange.relatedPosts.map((r, i) => (
                  <SourceRow
                    key={`${r.url}-${i}`}
                    title={r.title}
                    url={r.url}
                    snippet={r.snippet}
                    publishedAt={r.publishedAt}
                    originType={r.originType}
                  />
                ))}
              </ul>
            </div>
          )}

          {exchange.citations.length > 0 && dedupedExtraRelated.length > 0 && (
            <details className="dd-search-extra-sources">
              <summary>Ещё найденные заметки ({dedupedExtraRelated.length})</summary>
              <ul className="dd-search-source-list">
                {dedupedExtraRelated.map((r, i) => (
                  <SourceRow
                    key={`${r.url}-${i}`}
                    title={r.title}
                    url={r.url}
                    snippet={r.snippet}
                    publishedAt={r.publishedAt}
                    originType={r.originType}
                  />
                ))}
              </ul>
            </details>
          )}

          {!loading && (
            <form className="dd-search-followup" onSubmit={onFollowUpSubmit}>
              <input
                type="text"
                className="dd-search-input"
                aria-label="Уточняющий вопрос"
                value={followUp}
                onChange={(e) => setFollowUp(e.target.value)}
                placeholder="Уточнить по этому ответу…"
                maxLength={1000}
              />
              <button type="submit" className="dd-search-btn" disabled={!followUp.trim()}>
                Спросить
              </button>
            </form>
          )}
        </div>
      )}
    </section>
  )
}
