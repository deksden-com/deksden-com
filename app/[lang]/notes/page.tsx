import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { feed, noteDate, notesUrl, normalizeNoteTag, type NoteSummary } from '@/lib/bloggy-notes'
import { docovedSearchConfigured } from '@/lib/docoved-search'
import NotesSearch from './notes-search'
import NoteThumb from './note-thumb'
import './notes.css'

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
      return heading ? <Link key={i} prefetch={false} href={'/ru/notes/' + item.id}>{part}</Link> : part
    })
  }
  const title = preview(item.title, true)
  const excerpt = preview(item.excerpt)
  const rawMedia = item.media
  const media =
    rawMedia &&
    typeof rawMedia.file === 'string' &&
    /^[a-f0-9]{64}$/.test(rawMedia.file) &&
    (rawMedia.kind === 'image' || rawMedia.kind === 'video') &&
    typeof rawMedia.count === 'number' &&
    Number.isSafeInteger(rawMedia.count) &&
    rawMedia.count >= 1
      ? rawMedia
      : null
  const href = '/ru/notes/' + item.id
  return <article className={'dd-note-preview' + (media ? ' has-media' : '')}>
    <div className="dd-note-preview-main">
      <Link className="dd-note-meta" prefetch={false} href={href}>
        <time dateTime={item.publishedAt}>{noteDate(item.publishedAt)}</time> · №{item.id}
      </Link>
      <h2>{title}</h2>
      {item.excerpt && <p>{excerpt}</p>}
      {remaining.size > 0 && <div className="dd-tags">
        {[...remaining].map(key => <Link key={key} className="dd-tag" prefetch={false} href={notesUrl(key)}>#{key}</Link>)}
      </div>}
    </div>
    {media && <Link className="dd-note-thumb not-prose" prefetch={false} href={href} aria-hidden="true" tabIndex={-1}>
      {media.kind === 'image'
        ? <NoteThumb key={'/api/notes/' + item.id + '/' + media.file + '?thumb=1'} src={'/api/notes/' + item.id + '/' + media.file + '?thumb=1'} count={media.count} />
        : <>
            <span className="dd-note-thumb-video">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              <span>Видео</span>
            </span>
            {media.count > 1 && <span className="dd-note-thumb-badge">+{media.count - 1}</span>}
          </>}
    </Link>}
  </article>
}

export default async function Notes(props: Props) {
  const { page, tag } = await filters(props)
  const data = await feed(page, tag)
  if (!data || ((page > 1 || tag) && !data.items.length)) notFound()
  const topics = (data.tags ?? []).map(t =>
    <Link key={t.tag} className={'dd-tag' + (tag === t.tag ? ' selected' : '')}
      aria-current={tag === t.tag ? 'page' : undefined} prefetch={false} href={notesUrl(t.tag)}>
      #{t.tag} <span>{t.count}</span>
    </Link>)
  return <main className="dd-notes">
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
    {data.items.map(item => <NotePreview key={item.id} item={item} />)}
    <nav aria-label="Страницы" className="dd-note-pages">
      {page > 1 ? <Link href={notesUrl(tag, page - 1)}>← Новее</Link> : <span />}
      {page * data.pageSize < data.total && <Link href={notesUrl(tag, page + 1)}>Старее →</Link>}
    </nav>
  </main>
}
