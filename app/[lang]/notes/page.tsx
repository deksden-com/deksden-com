import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import {
  feed,
  noteDate,
  notesUrl,
  normalizeNoteTag,
  sanitizeNoteMediaPreview,
  type NoteSummary
} from '@/lib/bloggy-notes'
import { docovedSearchConfigured } from '@/lib/docoved-search'
import NotesSearch from './notes-search'
import NoteThumb from './note-thumb'
import NoteLink from './note-link'
import { NotesFeedCacheSync } from './notes-preview-context'

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ page?: string; tag?: string }>
}

async function filters({ searchParams, params }: Props) {
  const { page = '1', tag: raw } = await searchParams
  if (typeof page !== 'string' || !/^[1-9]\d{0,5}$/.test(page)) notFound()
  const tag = typeof raw === 'string' ? normalizeNoteTag(raw) : ''
  if (raw !== undefined && !tag) notFound()
  const { lang } = await params
  if (lang === 'en') redirect(notesUrl(tag, Number(page)))
  if (lang !== 'ru') notFound()
  return { page: Number(page), tag }
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  // Nextra also calls this with an empty object when building its static page map.
  if (!props.params) return { title: 'Заметки' }
  const { page, tag } = await filters(props)
  const data = await feed(page, tag)
  if (!data || ((page > 1 || tag) && !data.items.length)) notFound()
  return {
    title: 'Заметки' + (tag ? ' · #' + tag : '') + (page > 1 ? ' · ' + page : ''),
    description: 'DEKSDEN notes. Заметки Дениса Киселёва об ИИ, разработке и инструментах.',
    alternates: { canonical: notesUrl(tag, page) }
  }
}

function publicationCount(total: number) {
  const form = new Intl.PluralRules('ru').select(total)
  return total.toLocaleString('ru-RU') + ' ' + (form === 'one' ? 'публикация' : form === 'few' ? 'публикации' : 'публикаций')
}

function NotePreview({ item }: { item: NoteSummary }) {
  const remaining = new Set(item.tags)
  function preview(text: string, heading = false) {
    return text.split(/((?<![\p{L}\p{M}\p{N}_/#])#[\p{L}\p{M}\p{N}_]+)/u).map((part, i) => {
      if (!part) return null
      const tag = part.startsWith('#') && normalizeNoteTag(part.slice(1))
      if (tag && item.tags?.includes(tag)) {
        remaining.delete(tag)
        return <Link key={i} className="dd-note-hashtag" prefetch={false} href={notesUrl(tag)}>{part}</Link>
      }
      return heading ? <NoteLink key={i} href={'/ru/notes/' + item.id} preview={item}>{part}</NoteLink> : part
    })
  }
  const title = preview(item.title, true)
  const excerpt = preview(item.excerpt)
  const media = item.media ?? null
  const href = '/ru/notes/' + item.id
  return <article className={'dd-note-preview' + (media ? ' has-media' : '')}>
    <div className="dd-note-preview-main">
      <NoteLink className="dd-note-meta" href={href} preview={item}>
        <time dateTime={item.publishedAt}>{noteDate(item.publishedAt)}</time> · №{item.id}
      </NoteLink>
      <h2>{title}</h2>
      {item.excerpt && <p>{excerpt}</p>}
      {remaining.size > 0 && <div className="dd-tags">
        {[...remaining].map(key => <Link key={key} className="dd-tag" prefetch={false} href={notesUrl(key)}>#{key}</Link>)}
      </div>}
    </div>
    {media && <NoteLink className="dd-note-thumb not-prose" href={href} preview={item} aria-hidden="true" tabIndex={-1}>
      {media.kind === 'image'
        ? <NoteThumb key={'/api/notes/' + item.id + '/' + media.file + '?thumb=1'} src={'/api/notes/' + item.id + '/' + media.file + '?thumb=1'} count={media.count} />
        : <>
            <span className="dd-note-thumb-video">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              <span>Видео</span>
            </span>
            {media.count > 1 && <span className="dd-note-thumb-badge">+{media.count - 1}</span>}
          </>}
    </NoteLink>}
  </article>
}

export default async function Notes(props: Props) {
  const { page, tag } = await filters(props)
  const data = await feed(page, tag)
  if (!data || ((page > 1 || tag) && !data.items.length)) notFound()
  const sanitizedItems: NoteSummary[] = data.items.map(item => ({
    ...item,
    media: sanitizeNoteMediaPreview(item.media)
  }))
  const topics = (data.tags ?? []).map(t =>
    <Link key={t.tag} className={'dd-tag' + (tag === t.tag ? ' selected' : '')}
      aria-current={tag === t.tag ? 'page' : undefined} prefetch={false} href={notesUrl(t.tag)}>
      #{t.tag} <span>{t.count}</span>
    </Link>)
  return <main className="dd-notes">
    <NotesFeedCacheSync items={sanitizedItems} />
    <h1>Заметки{tag && ' · #' + tag}</h1>
    <p className="dd-note-meta">DEKSDEN notes · {publicationCount(data.total)}
      {tag && <> · <Link href={notesUrl()}>Все заметки</Link></>}
    </p>
    {docovedSearchConfigured() && <NotesSearch initialTag={tag} />}
    {topics.length > 0 && <nav className="dd-note-topics" aria-label="Темы заметок">
      <div className="dd-tags">{topics.slice(0, 6)}</div>
      {topics.length > 6 && <details>
        <summary>Ещё {topics.length - 6}</summary>
        <div className="dd-tags">{topics.slice(6)}</div>
      </details>}
    </nav>}
    {sanitizedItems.map(item => <NotePreview key={item.id} item={item} />)}
    <nav aria-label="Страницы" className="dd-note-pages">
      {page > 1 ? <NoteLink href={notesUrl(tag, page - 1)}>← Новее</NoteLink> : <span />}
      {page * data.pageSize < data.total && <NoteLink href={notesUrl(tag, page + 1)}>Старее →</NoteLink>}
    </nav>
  </main>
}
