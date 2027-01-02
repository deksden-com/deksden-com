'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { noteDate, sanitizeNoteMediaPreview, type NoteSummary } from '@/lib/note-format'
import { useNotesPreview } from '../notes-preview-context'

export default function NoteDetailLoading() {
  const params = useParams<{ id?: string }>()
  const rawId = typeof params?.id === 'string' ? params.id : ''
  const validId = /^[1-9]\d{0,9}$/.test(rawId) ? Number(rawId) : null

  const { getPreview, hydrateFromStorage } = useNotesPreview()
  const syncPreview = validId !== null ? getPreview(validId) : null
  const [storedPreview, setStoredPreview] = useState<NoteSummary | null>(null)
  const [thumbErrorFor, setThumbErrorFor] = useState<string | null>(null)

  useEffect(() => {
    if (syncPreview !== null || validId === null) {
      setStoredPreview(null)
      return
    }
    hydrateFromStorage()
    setStoredPreview(getPreview(validId))
  }, [syncPreview, validId, getPreview, hydrateFromStorage])

  const preview = syncPreview ?? (storedPreview?.id === validId ? storedPreview : null)
  const media = preview?.media ? sanitizeNoteMediaPreview(preview.media) : null
  const thumbSrc =
    preview && media?.kind === 'image'
      ? `/api/notes/${preview.id}/${media.file}?thumb=1`
      : null
  const showThumb = Boolean(thumbSrc && thumbErrorFor !== thumbSrc)
  const dateLabel = preview?.publishedAt ? noteDate(preview.publishedAt) : ''

  if (preview) {
    return (
      <main className="dd-notes dd-note-preview-shell" aria-busy="true">
        <nav className="dd-note-meta">
          <Link href="/ru/notes" prefetch={false}>← Заметки</Link>
          {dateLabel && (
            <>
              {' · '}
              <time dateTime={preview.publishedAt}>{dateLabel}</time>
            </>
          )}
          {' · №'}
          {preview.id}
        </nav>
        <article aria-label={preview.title}>
          <div className="dd-note-body">
            <h1>{preview.title}</h1>
            {showThumb && thumbSrc && (
              <div className="dd-note-image dd-note-preview-media">
                <img
                  src={thumbSrc}
                  alt=""
                  aria-hidden="true"
                  loading="eager"
                  decoding="async"
                  onError={() => setThumbErrorFor(thumbSrc)}
                />
              </div>
            )}
            {preview.excerpt && (
              <div className="dd-note-paragraph dd-note-preview-excerpt">
                {preview.excerpt}
              </div>
            )}
            <div className="dd-note-loading-status" role="status" aria-live="polite">
              <span className="dd-note-loading-dot" aria-hidden="true" />
              <span>Загружаю полный текст заметки…</span>
            </div>
            <div className="dd-note-skeleton-lines" aria-hidden="true">
              <span className="dd-skel-line" />
              <span className="dd-skel-line is-medium" />
              <span className="dd-skel-line is-short" />
            </div>
          </div>
          {preview.tags && preview.tags.length > 0 && (
            <div className="dd-tags" aria-hidden="true">
              {preview.tags.map((tag) => (
                <span className="dd-tag" key={tag}>#{tag}</span>
              ))}
            </div>
          )}
        </article>
      </main>
    )
  }

  return (
    <main className="dd-notes dd-note-preview-shell" aria-busy="true">
      <nav className="dd-note-meta">
        <Link href="/ru/notes" prefetch={false}>← Заметки</Link>
        {validId !== null && ` · №${validId}`}
      </nav>
      <article aria-label="Загрузка заметки">
        <div className="dd-note-body">
          <div className="dd-skel-bar is-title" aria-hidden="true" />
          <div className="dd-note-loading-status" role="status" aria-live="polite">
            <span className="dd-note-loading-dot" aria-hidden="true" />
            <span>Загружаю заметку…</span>
          </div>
          <div className="dd-note-skeleton-lines" aria-hidden="true">
            <span className="dd-skel-line" />
            <span className="dd-skel-line" />
            <span className="dd-skel-line is-medium" />
            <span className="dd-skel-line is-short" />
          </div>
        </div>
      </article>
    </main>
  )
}
