import 'server-only'
import { cache } from 'react'
import { buildBloggyFetchInit, type BloggyFetchInit } from './bloggy-fetch-init'
import {
  noteDate,
  normalizeNoteTag,
  notesUrl,
  sanitizeNoteMediaPreview,
  type NoteMediaPreview,
  type NoteSummary
} from './note-format'

export type { NoteMediaPreview, NoteSummary }
export { noteDate, normalizeNoteTag, notesUrl, sanitizeNoteMediaPreview }

export type NoteNode = string | {
  tag: string
  children: NoteNode[]
  href?: string
  file?: string
  open?: boolean
  start?: number
  reversed?: boolean
  value?: number
  colspan?: number
  rowspan?: number
  noteId?: number
  noteTitle?: string
  noteDate?: string
}
export type Note = NoteSummary & {
  body: NoteNode[]
  attribution: string | null
  simplified: boolean
  links: { label: string; url: string }[]
}
type Feed = { tags?: { tag: string; count: number }[]; total: number; page: number; pageSize: number; items: NoteSummary[] }

export const notesConfigured = () => Boolean(process.env.BLOGGY_SITE_KEY?.trim())

/** This is the only request which carries a Bloggy credential. Never follow redirects. */
export async function requestBloggy(path: string, init?: BloggyFetchInit) {
  const origin = new URL(process.env.BLOGGY_SITE_ORIGIN || 'https://dd-bloggy.exe.xyz')
  if (origin.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' &&
    origin.protocol === 'http:' && ['localhost','127.0.0.1'].includes(origin.hostname))) throw Error('Invalid Bloggy origin')
  const key = process.env.BLOGGY_SITE_KEY?.trim()
  if (!key) return new Response(null, { status: 404 })
  return fetch(origin.origin + '/api/v1/site/notes' + path, buildBloggyFetchInit(key, init))
}

async function read<T>(path: string, revalidate = 60): Promise<T | null> {
  const response = await requestBloggy(path, { next: { revalidate } })
  if (response.status === 404) return null
  if (!response.ok) throw Error('Bloggy mirror unavailable (' + response.status + ')')
  const envelope = await response.json()
  if (envelope?.schemaVersion !== 1 || !envelope.data) throw Error('Unexpected Bloggy response')
  return envelope.data
}

export const noteIndex = () => read<Pick<NoteSummary, 'id' | 'updatedAt'>[]>('?index=1')

export const feed = cache((page: number, tag = '') =>
  read<Feed>('?page=' + page + (tag ? '&tag=' + encodeURIComponent(tag) : '')))
export const note = cache((id: string) =>
  /^[1-9]\d{0,9}$/.test(id) ? read<Note | { redirectId: number }>('/' + id) : Promise.resolve(null))
