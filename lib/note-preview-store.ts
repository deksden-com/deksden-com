import { sanitizeNoteSummary, type NoteSummary } from './note-format.ts'

export const PREVIEW_STORAGE_KEY = 'dd:notes:preview:v1'
export const MAX_PREVIEW_ENTRIES = 40
export const PREVIEW_TTL_MS = 30 * 60_000

export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

type NotePreviewEntry = {
  preview: NoteSummary
  cachedAt: number
}

function mergePreview(existing: NoteSummary, incoming: NoteSummary): NoteSummary {
  const tags = incoming.tags && incoming.tags.length > 0 ? incoming.tags : existing.tags
  const media = incoming.media !== undefined ? incoming.media : existing.media
  return {
    id: incoming.id,
    title: incoming.title || existing.title,
    excerpt: incoming.excerpt || existing.excerpt,
    ...(tags && tags.length > 0 ? { tags } : {}),
    ...(media !== undefined ? { media } : {}),
    publishedAt: incoming.publishedAt || existing.publishedAt,
    updatedAt: incoming.updatedAt || existing.updatedAt
  }
}

export function createNotePreviewStore(storage?: StorageLike | null) {
  const entries = new Map<number, NotePreviewEntry>()
  let hydrated = false

  function pruneExpired(now: number) {
    for (const [id, entry] of entries) {
      if (now - entry.cachedAt > PREVIEW_TTL_MS) {
        entries.delete(id)
      }
    }
  }

  function evictOverflow() {
    while (entries.size > MAX_PREVIEW_ENTRIES) {
      const oldestKey = entries.keys().next().value
      if (oldestKey === undefined) break
      entries.delete(oldestKey)
    }
  }

  function persist(now: number) {
    if (!storage) return
    pruneExpired(now)
    evictOverflow()
    try {
      const serialized = JSON.stringify(Array.from(entries.values()))
      storage.setItem(PREVIEW_STORAGE_KEY, serialized)
    } catch {
      // Ignore storage quota or security restrictions (e.g. private browsing).
    }
  }

  function hydrateFromStorage(now = Date.now()): void {
    if (hydrated) return
    hydrated = true
    if (!storage) return
    try {
      const raw = storage.getItem(PREVIEW_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as unknown
      if (!Array.isArray(parsed)) return

      for (const candidate of parsed) {
        if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) continue
        const record = candidate as Record<string, unknown>
        const cachedAt = typeof record.cachedAt === 'number' && Number.isFinite(record.cachedAt)
          ? record.cachedAt
          : 0
        if (cachedAt <= 0 || cachedAt > now + 60_000 || now - cachedAt > PREVIEW_TTL_MS) continue
        const preview = sanitizeNoteSummary(record.preview)
        if (!preview) continue
        const existing = entries.get(preview.id)
        if (existing) {
          if (existing.cachedAt >= cachedAt) {
            const merged = mergePreview(preview, existing.preview)
            entries.set(preview.id, { preview: merged, cachedAt: existing.cachedAt })
          } else {
            const merged = mergePreview(existing.preview, preview)
            entries.delete(preview.id)
            entries.set(preview.id, { preview: merged, cachedAt })
          }
        } else {
          entries.set(preview.id, { preview, cachedAt })
        }
      }
      evictOverflow()
    } catch {
      // Ignore corrupt storage data or blocked access.
    }
  }

  function upsert(item: NoteSummary, now: number, touchOrder: boolean): boolean {
    const clean = sanitizeNoteSummary(item)
    if (!clean) return false
    const existing = entries.get(clean.id)
    const preview = existing && now - existing.cachedAt <= PREVIEW_TTL_MS
      ? mergePreview(existing.preview, clean)
      : clean
    if (touchOrder || !existing) {
      entries.delete(clean.id)
    }
    entries.set(clean.id, { preview, cachedAt: now })
    return true
  }

  function seedPreviews(items: NoteSummary[], now = Date.now()): void {
    pruneExpired(now)
    let changed = false
    for (const item of items) {
      if (upsert(item, now, true)) changed = true
    }
    if (!changed) return
    evictOverflow()
    persist(now)
  }

  function savePreview(item: NoteSummary, now = Date.now()): void {
    pruneExpired(now)
    if (!upsert(item, now, true)) return
    evictOverflow()
    persist(now)
  }

  function getPreview(id: number, now = Date.now()): NoteSummary | null {
    const entry = entries.get(id)
    if (!entry) return null
    if (now - entry.cachedAt > PREVIEW_TTL_MS) {
      return null
    }
    return entry.preview
  }

  function getPreviewFromStorage(id: number, now = Date.now()): NoteSummary | null {
    if (!hydrated) {
      hydrateFromStorage(now)
    }
    return getPreview(id, now)
  }

  function clear(): void {
    entries.clear()
    hydrated = false
    if (!storage) return
    try {
      storage.removeItem(PREVIEW_STORAGE_KEY)
    } catch {
      // Ignore blocked storage removal.
    }
  }

  return {
    hydrateFromStorage,
    seedPreviews,
    savePreview,
    getPreview,
    getPreviewFromStorage,
    clear
  }
}
