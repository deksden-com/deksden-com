import assert from 'node:assert/strict'
import test from 'node:test'
import { buildBloggyFetchInit } from '../lib/bloggy-fetch-init.ts'
import { noteDate, sanitizeNoteMediaPreview, sanitizeNoteSummary } from '../lib/note-format.ts'
import {
  createNotePreviewStore,
  MAX_PREVIEW_ENTRIES,
  PREVIEW_STORAGE_KEY,
  PREVIEW_TTL_MS,
  type StorageLike
} from '../lib/note-preview-store.ts'

const VALID_SHA = 'a'.repeat(64)

function createMemoryStorage(initial?: Record<string, string>): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>(Object.entries(initial ?? {}))
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value)
    },
    removeItem: (key) => {
      data.delete(key)
    }
  }
}

test('sanitizeNoteMediaPreview validates sha256, kind, count, and dimensions', () => {
  assert.deepEqual(
    sanitizeNoteMediaPreview({ file: VALID_SHA, kind: 'image', width: 1200.4, height: 800.6, count: 3 }),
    { file: VALID_SHA, kind: 'image', width: 1200, height: 801, count: 3 }
  )
  assert.deepEqual(
    sanitizeNoteMediaPreview({ file: VALID_SHA, kind: 'video', width: -10, height: Number.NaN, count: 1 }),
    { file: VALID_SHA, kind: 'video', width: null, height: null, count: 1 }
  )
  assert.equal(sanitizeNoteMediaPreview(null), null)
  assert.equal(sanitizeNoteMediaPreview({ file: 'A'.repeat(64), kind: 'image', width: 10, height: 10, count: 1 }), null)
  assert.equal(sanitizeNoteMediaPreview({ file: VALID_SHA, kind: 'audio', width: null, height: null, count: 1 }), null)
  assert.equal(sanitizeNoteMediaPreview({ file: VALID_SHA, kind: 'image', width: null, height: null, count: 0 }), null)
})

test('sanitizeNoteSummary normalizes tags, clamps strings, and rejects invalid ids/titles', () => {
  assert.equal(sanitizeNoteSummary({ id: 0, title: 'x', excerpt: '', publishedAt: '', updatedAt: '' }), null)
  assert.equal(sanitizeNoteSummary({ id: 10, title: '   ', excerpt: '', publishedAt: '', updatedAt: '' }), null)
  assert.equal(sanitizeNoteSummary({ id: 10.5, title: 'x', excerpt: '', publishedAt: '', updatedAt: '' }), null)

  const summary = sanitizeNoteSummary({
    id: 42,
    title: '  ' + 'A'.repeat(400),
    excerpt: '  ' + 'B'.repeat(600),
    tags: ['AI', 'ai', 'bad-tag!', 'МЛ_2026', ...Array.from({ length: 40 }, (_, i) => `tag${i}`)],
    media: { file: 'bad', kind: 'image', width: null, height: null, count: 1 },
    publishedAt: '2026-12-31T10:00:00Z',
    updatedAt: '2026-12-31T11:00:00Z'
  })
  assert.ok(summary)
  assert.equal(summary.id, 42)
  assert.equal(summary.title.length, 300)
  assert.equal(summary.excerpt.length, 500)
  assert.equal(summary.media, null)
  assert.equal(summary.tags?.length, 30)
  assert.deepEqual(summary.tags?.slice(0, 2), ['ai', 'мл_2026'])
})

test('noteDate guards empty and invalid timestamps', () => {
  assert.equal(noteDate(''), '')
  assert.equal(noteDate('not-a-date'), '')
  assert.match(noteDate('2026-12-31T12:00:00.000Z'), /2026/)
})

test('preview store merges richer existing fields and keeps partial updates non-destructive', () => {
  const storage = createMemoryStorage()
  const store = createNotePreviewStore(storage)
  const t0 = 1_000_000

  store.seedPreviews([
    {
      id: 1707,
      title: 'Full title',
      excerpt: 'Full excerpt from feed',
      tags: ['ai', 'agents'],
      media: { file: VALID_SHA, kind: 'image', width: 800, height: 600, count: 2 },
      publishedAt: '2026-12-31T10:00:00Z',
      updatedAt: '2026-12-31T10:00:00Z'
    }
  ], t0)

  store.savePreview({
    id: 1707,
    title: 'Updated title',
    excerpt: '',
    publishedAt: '',
    updatedAt: ''
  }, t0 + 1000)

  assert.deepEqual(store.getPreview(1707, t0 + 2000), {
    id: 1707,
    title: 'Updated title',
    excerpt: 'Full excerpt from feed',
    tags: ['ai', 'agents'],
    media: { file: VALID_SHA, kind: 'image', width: 800, height: 600, count: 2 },
    publishedAt: '2026-12-31T10:00:00Z',
    updatedAt: '2026-12-31T10:00:00Z'
  })
})

test('preview store enforces LRU cap of 40 and promotes touched entries', () => {
  const storage = createMemoryStorage()
  const store = createNotePreviewStore(storage)
  const t0 = 1_000_000

  store.seedPreviews(
    Array.from({ length: MAX_PREVIEW_ENTRIES }, (_, i) => ({
      id: i + 1,
      title: `Note ${i + 1}`,
      excerpt: '',
      publishedAt: '',
      updatedAt: ''
    })),
    t0
  )

  // Touch note 1 so note 2 becomes the oldest entry.
  store.savePreview({ id: 1, title: 'Note 1', excerpt: '', publishedAt: '', updatedAt: '' }, t0 + 10)
  store.savePreview({ id: 41, title: 'Note 41', excerpt: '', publishedAt: '', updatedAt: '' }, t0 + 20)

  assert.ok(store.getPreview(1, t0 + 30))
  assert.equal(store.getPreview(2, t0 + 30), null)
  assert.ok(store.getPreview(41, t0 + 30))
})

test('preview store expires entries after TTL and hydrates safely from storage', () => {
  const t0 = 5_000_000
  const storage = createMemoryStorage()
  const writer = createNotePreviewStore(storage)
  writer.seedPreviews([
    { id: 10, title: 'Fresh', excerpt: 'ok', publishedAt: '', updatedAt: '' }
  ], t0)
  writer.seedPreviews([
    { id: 11, title: 'Old', excerpt: 'stale', publishedAt: '', updatedAt: '' }
  ], t0 - PREVIEW_TTL_MS - 1)

  // Note: pruneExpired removes note 11 during write; inject an expired entry directly to test hydration filter.
  storage.setItem(
    PREVIEW_STORAGE_KEY,
    JSON.stringify([
      { preview: { id: 10, title: 'Fresh', excerpt: 'ok', publishedAt: '', updatedAt: '' }, cachedAt: t0 },
      { preview: { id: 11, title: 'Old', excerpt: 'stale', publishedAt: '', updatedAt: '' }, cachedAt: t0 - PREVIEW_TTL_MS - 1 },
      { preview: { id: 12, title: '   ', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: t0 }
    ])
  )

  const reader = createNotePreviewStore(storage)
  assert.equal(reader.getPreview(10, t0 + 1000), null)
  assert.equal(reader.getPreviewFromStorage(10, t0 + 1000)?.title, 'Fresh')
  assert.equal(reader.getPreview(11, t0 + 1000), null)
  assert.equal(reader.getPreview(12, t0 + 1000), null)
  assert.equal(reader.getPreview(10, t0 + PREVIEW_TTL_MS + 1), null)
})

test('preview store ignores corrupt JSON and throwing storage', () => {
  const broken: StorageLike = {
    getItem: () => '{not-json',
    setItem: () => {
      throw new Error('QuotaExceededError')
    },
    removeItem: () => {
      throw new Error('SecurityError')
    }
  }
  const store = createNotePreviewStore(broken)
  assert.doesNotThrow(() => store.hydrateFromStorage())
  assert.doesNotThrow(() =>
    store.savePreview({ id: 7, title: 'Safe', excerpt: '', publishedAt: '', updatedAt: '' })
  )
  assert.equal(store.getPreview(7)?.title, 'Safe')
  assert.doesNotThrow(() => store.clear())
  assert.equal(store.getPreview(7), null)
})

test('buildBloggyFetchInit omits cache no-store when next.revalidate is set and keeps it for uncached calls', () => {
  const cached = buildBloggyFetchInit('bgk_test', { next: { revalidate: 60 } })
  assert.equal('cache' in cached, false)
  assert.deepEqual(cached.next, { revalidate: 60 })
  assert.equal(cached.redirect, 'error')
  assert.equal(new Headers(cached.headers).get('authorization'), 'Bearer bgk_test')
  assert.ok(cached.signal)

  const overrideConflict = buildBloggyFetchInit('bgk_test', {
    cache: 'no-store',
    next: { revalidate: 60 }
  })
  assert.equal('cache' in overrideConflict, false)
  assert.deepEqual(overrideConflict.next, { revalidate: 60 })

  const media = buildBloggyFetchInit('bgk_test', {
    method: 'GET',
    headers: { Range: 'bytes=0-9', Authorization: 'Bearer spoofed' },
    redirect: 'follow'
  })
  assert.equal(media.cache, 'no-store')
  assert.equal('next' in media, false)
  assert.equal(media.redirect, 'error')
  assert.equal(new Headers(media.headers).get('authorization'), 'Bearer bgk_test')
  assert.equal(new Headers(media.headers).get('range'), 'bytes=0-9')

  const tagsOnly = buildBloggyFetchInit('bgk_test', { next: { tags: ['notes'] } })
  assert.equal(tagsOnly.cache, 'no-store')
  assert.deepEqual(tagsOnly.next, { tags: ['notes'] })

  const eternal = buildBloggyFetchInit('bgk_test', { next: { revalidate: false } })
  assert.equal('cache' in eternal, false)
  assert.deepEqual(eternal.next, { revalidate: false })
})

test('preview store clears removed media on explicit null but preserves on omitted undefined', () => {
  const store = createNotePreviewStore(createMemoryStorage())
  const t0 = 2_000_000
  store.seedPreviews([
    {
      id: 99,
      title: 'With photo',
      excerpt: 'hello',
      media: { file: VALID_SHA, kind: 'image', width: 100, height: 100, count: 1 },
      publishedAt: '',
      updatedAt: ''
    }
  ], t0)
  // Partial update omits `media` -> keep existing photo.
  store.savePreview({ id: 99, title: 'With photo', excerpt: '', publishedAt: '', updatedAt: '' }, t0 + 10)
  assert.equal(store.getPreview(99, t0 + 20)?.media?.file, VALID_SHA)
  // Fresh feed update passes explicit `media: null` -> clear removed photo.
  store.seedPreviews([{ id: 99, title: 'Without photo', excerpt: 'hello', media: null, publishedAt: '', updatedAt: '' }], t0 + 30)
  assert.equal(store.getPreview(99, t0 + 40)?.media, null)
})

test('seedPreviews refreshes LRU order and hydrateFromStorage is idempotent and rejects future skew', () => {
  const t0 = 5_000_000
  const storage = createMemoryStorage()
  storage.setItem(
    PREVIEW_STORAGE_KEY,
    JSON.stringify([
      { preview: { id: 1, title: 'Valid', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: t0 },
      { preview: { id: 2, title: 'Future', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: t0 + 120_000 },
      { preview: { id: 3, title: 'Zero', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: 0 },
      { preview: { id: 4, title: 'Exact', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: t0 - PREVIEW_TTL_MS }
    ])
  )
  const store = createNotePreviewStore(storage)
  store.hydrateFromStorage(t0)
  assert.equal(store.getPreview(1, t0)?.title, 'Valid')
  assert.equal(store.getPreview(2, t0), null)
  assert.equal(store.getPreview(3, t0), null)
  assert.equal(store.getPreview(4, t0)?.title, 'Exact')

  // Mutate underlying storage after first hydration -> second hydrateFromStorage must be a no-op.
  storage.setItem(
    PREVIEW_STORAGE_KEY,
    JSON.stringify([{ preview: { id: 55, title: 'ShouldNotAppear', excerpt: '', publishedAt: '', updatedAt: '' }, cachedAt: t0 }])
  )
  store.hydrateFromStorage(t0)
  assert.equal(store.getPreview(55, t0), null)

  // Re-seeding id 1 refreshes its LRU position ahead of ids 10..48.
  const lru = createNotePreviewStore(createMemoryStorage())
  lru.seedPreviews(
    Array.from({ length: MAX_PREVIEW_ENTRIES }, (_, i) => ({
      id: i + 1,
      title: `N${i + 1}`,
      excerpt: '',
      publishedAt: '',
      updatedAt: ''
    })),
    t0
  )
  lru.seedPreviews([{ id: 1, title: 'N1 refreshed', excerpt: '', publishedAt: '', updatedAt: '' }], t0 + 10)
  lru.savePreview({ id: 99, title: 'N99', excerpt: '', publishedAt: '', updatedAt: '' }, t0 + 20)
  assert.equal(lru.getPreview(1, t0 + 30)?.title, 'N1 refreshed')
  assert.equal(lru.getPreview(2, t0 + 30), null)
})

test('sanitizeNoteSummary clamps by code points without splitting emoji surrogate pairs', () => {
  const emojiTitle = '🚀'.repeat(305)
  const summary = sanitizeNoteSummary({ id: 5, title: emojiTitle, excerpt: '', publishedAt: '', updatedAt: '' })
  assert.ok(summary)
  assert.equal(Array.from(summary.title).length, 300)
  assert.equal(summary.title.endsWith('🚀'), true)
  assert.equal(sanitizeNoteSummary({ id: 10_000_000_000, title: 'too big', excerpt: '', publishedAt: '', updatedAt: '' }), null)
})
