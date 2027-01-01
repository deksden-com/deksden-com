import 'server-only'
import { cache } from 'react'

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
export async function requestBloggy(path: string, init?: RequestInit) {
  const origin = new URL(process.env.BLOGGY_SITE_ORIGIN || 'https://dd-bloggy.exe.xyz')
  if (origin.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' &&
    origin.protocol === 'http:' && ['localhost','127.0.0.1'].includes(origin.hostname))) throw Error('Invalid Bloggy origin')
  const key = process.env.BLOGGY_SITE_KEY?.trim()
  if (!key) return new Response(null, { status: 404 })
  const headers = new Headers(init?.headers)
  headers.set('Authorization', 'Bearer ' + key)
  return fetch(origin.origin + '/api/v1/site/notes' + path, {
    ...init, headers, cache: 'no-store', redirect: 'error',
    signal: init?.signal ?? AbortSignal.timeout(12000)
  })
}

async function read<T>(path: string): Promise<T | null> {
  const response = await requestBloggy(path)
  if (response.status === 404) return null
  if (!response.ok) throw Error('Bloggy mirror unavailable (' + response.status + ')')
  const envelope = await response.json()
  if (envelope?.schemaVersion !== 1 || !envelope.data) throw Error('Unexpected Bloggy response')
  return envelope.data
}

export const noteIndex = () => read<Pick<NoteSummary, 'id' | 'updatedAt'>[]>('?index=1')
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

export const feed = cache((page: number, tag = '') =>
  read<Feed>('?page=' + page + (tag ? '&tag=' + encodeURIComponent(tag) : '')))
export const note = cache((id: string) =>
  /^[1-9]\d{0,9}$/.test(id) ? read<Note | { redirectId: number }>('/' + id) : Promise.resolve(null))
export const noteDate = (iso: string) => new Date(iso).toLocaleDateString('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Moscow'
})
