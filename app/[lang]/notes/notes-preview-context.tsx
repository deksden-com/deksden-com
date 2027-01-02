'use client'

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { createNotePreviewStore, type StorageLike } from '@/lib/note-preview-store'
import type { NoteSummary } from '@/lib/note-format'

function getSafeSessionStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.sessionStorage : null
  } catch {
    return null
  }
}

const previewStore = createNotePreviewStore(getSafeSessionStorage())

type NotesPreviewContextValue = {
  getPreview: (id: number) => NoteSummary | null
  savePreview: (item: NoteSummary) => void
  seedPreviews: (items: NoteSummary[]) => void
  hydrateFromStorage: () => void
}

const defaultValue: NotesPreviewContextValue = {
  getPreview: (id) => previewStore.getPreview(id),
  savePreview: (item) => previewStore.savePreview(item),
  seedPreviews: (items) => previewStore.seedPreviews(items),
  hydrateFromStorage: () => previewStore.hydrateFromStorage()
}

const NotesPreviewContext = createContext<NotesPreviewContextValue>(defaultValue)

export function NotesPreviewProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    previewStore.hydrateFromStorage()
  }, [])

  const value = useMemo<NotesPreviewContextValue>(() => defaultValue, [])

  return (
    <NotesPreviewContext.Provider value={value}>
      {children}
    </NotesPreviewContext.Provider>
  )
}

export function useNotesPreview(): NotesPreviewContextValue {
  return useContext(NotesPreviewContext)
}

export function NotesFeedCacheSync({ items }: { items: NoteSummary[] }) {
  const { seedPreviews } = useNotesPreview()

  useEffect(() => {
    if (items.length > 0) {
      seedPreviews(items)
    }
  }, [items, seedPreviews])

  return null
}
