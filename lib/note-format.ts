export type NoteMediaPreview = {
  file: string
  kind: 'image' | 'video'
  width: number | null
  height: number | null
  count: number
}

export type NoteSummary = {
  id: number
  title: string
  excerpt: string
  tags?: string[]
  media?: NoteMediaPreview | null
  publishedAt: string
  updatedAt: string
}

const MAX_NOTE_ID = 9_999_999_999
const MAX_TITLE_LENGTH = 300
const MAX_EXCERPT_LENGTH = 500
const MAX_TAGS = 30

export function normalizeNoteTag(value: string) {
  const tag = value.normalize('NFC').toLowerCase()
  return /^[\p{L}\p{M}\p{N}_]{1,128}$/u.test(tag) ? tag : ''
}

export function notesUrl(tag = '', page = 1) {
  const query = new URLSearchParams()
  if (tag) query.set('tag', tag)
  if (page > 1) query.set('page', String(page))
  return '/ru/notes' + (query.size ? '?' + query : '')
}

export function noteDate(iso: string): string {
  if (!iso || typeof iso !== 'string') return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Moscow'
  })
}

export function sanitizeNoteMediaPreview(raw: unknown): NoteMediaPreview | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const input = raw as Record<string, unknown>
  if (typeof input.file !== 'string' || !/^[a-f0-9]{64}$/.test(input.file)) return null
  if (input.kind !== 'image' && input.kind !== 'video') return null
  if (typeof input.count !== 'number' || !Number.isSafeInteger(input.count) || input.count < 1) return null

  const width =
    typeof input.width === 'number' && Number.isFinite(input.width) && input.width > 0
      ? Math.round(input.width)
      : null
  const height =
    typeof input.height === 'number' && Number.isFinite(input.height) && input.height > 0
      ? Math.round(input.height)
      : null

  return {
    file: input.file,
    kind: input.kind,
    width,
    height,
    count: input.count
  }
}

export function sanitizeNoteSummary(raw: unknown): NoteSummary | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const input = raw as Record<string, unknown>
  if (
    typeof input.id !== 'number' ||
    !Number.isSafeInteger(input.id) ||
    input.id < 1 ||
    input.id > MAX_NOTE_ID
  ) {
    return null
  }
  if (typeof input.title !== 'string') return null
  const title = Array.from(input.title.trim()).slice(0, MAX_TITLE_LENGTH).join('')
  if (!title) return null

  const excerpt = typeof input.excerpt === 'string'
    ? Array.from(input.excerpt.trim()).slice(0, MAX_EXCERPT_LENGTH).join('')
    : ''

  let tags: string[] | undefined
  if (Array.isArray(input.tags)) {
    const seen = new Set<string>()
    const normalized: string[] = []
    for (const item of input.tags) {
      if (typeof item !== 'string') continue
      const tag = normalizeNoteTag(item)
      if (!tag || seen.has(tag)) continue
      seen.add(tag)
      normalized.push(tag)
      if (normalized.length >= MAX_TAGS) break
    }
    if (normalized.length > 0) tags = normalized
  }

  const media = input.media === undefined ? undefined : sanitizeNoteMediaPreview(input.media)
  const publishedAt = typeof input.publishedAt === 'string' ? input.publishedAt.trim() : ''
  const updatedAt = typeof input.updatedAt === 'string' ? input.updatedAt.trim() : ''

  return {
    id: input.id,
    title,
    excerpt,
    ...(tags ? { tags } : {}),
    ...(media !== undefined ? { media } : {}),
    publishedAt,
    updatedAt
  }
}
