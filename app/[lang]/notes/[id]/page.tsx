import type { Metadata } from 'next'
import { createElement, type ReactNode } from 'react'
import { notFound, redirect, permanentRedirect } from 'next/navigation'
import Link from 'next/link'
import { note, noteDate, notesUrl, normalizeNoteTag, type NoteNode, type NoteSummary } from '@/lib/bloggy-notes'
import { getSiteUrl } from '@/lib/site-config'
import { isBareTelegramNoteUrl, isNonEmptyNoteTitle, isValidNoteRefDate, isValidNoteRefId } from '@/lib/note-links'
import { getSocialIconPath, sanitizeSocialHref } from '@/lib/social-links'
import NoteBody from '../note-body'
import NoteImage from '../note-image'
import NoteLink from '../note-link'

type Props = { params: Promise<{ lang: string; id: string }> }
const canonical = (id: number) => '/ru/notes/' + id

async function loadNote({ params }: Props) {
  const { lang, id } = await params
  if (!/^[1-9]\d{0,9}$/.test(id)) notFound()
  if (lang === 'en') redirect(canonical(Number(id)))
  if (lang !== 'ru') notFound()
  const item = await note(id)
  if (!item) notFound()
  if ('redirectId' in item) {
    if (!Number.isSafeInteger(item.redirectId) || item.redirectId < 1 || item.redirectId >= Number(id)) notFound()
    permanentRedirect(canonical(item.redirectId))
  }
  if (String(item.id) !== id) notFound()
  return item
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  // Nextra also calls this with an empty object when building its static page map.
  if (!props.params) return { title: 'Заметки' }
  const n = await loadNote(props)
  const description = n.excerpt || n.title
  return {
    title: n.title, description,
    alternates: { canonical: canonical(n.id) },
    openGraph: {
      type: 'article', locale: 'ru_RU', url: canonical(n.id), title: n.title, description,
      publishedTime: n.publishedAt, modifiedTime: n.updatedAt,
      images: ['/api/og?locale=ru&title=' + encodeURIComponent(n.title)]
    }
  }
}

const tags = new Set(['strong','em','u','s','code','sub','sup','mark','span','blockquote','pre',
  'div','summary','table','tbody','caption','tr','figure','figcaption','h2','h3','ul'])
function nodeText(nodes: NoteNode[]): string {
  return nodes.map(node => typeof node === 'string' ? node : nodeText(node.children)).join('')
}

function standaloneInternalLink(node: NoteNode, currentId: number) {
  if (typeof node === 'string' || node.tag !== 'p') return null
  const meaningful = node.children.filter(child => typeof child !== 'string' || child.trim().length > 0)
  if (meaningful.length !== 1) return null
  const only = meaningful[0]!
  if (typeof only === 'string' || only.tag !== 'a') return null
  if (!isValidNoteRefId(only.noteId) || only.noteId === currentId || !isNonEmptyNoteTitle(only.noteTitle)) return null
  if (!isBareTelegramNoteUrl(nodeText(only.children))) return null
  return {
    noteId: only.noteId,
    noteTitle: only.noteTitle.trim(),
    noteDate: isValidNoteRefDate(only.noteDate) ? only.noteDate : null
  }
}

function refPreview(noteId: number, title: string | null, date: string | null): NoteSummary | null {
  if (!title) return null
  const publishedAt = date ?? ''
  return { id: noteId, title, excerpt: '', publishedAt, updatedAt: publishedAt }
}

function render(
  nodes: NoteNode[],
  id: number,
  remaining: Set<string>,
  imgState: { seen: boolean },
  top = false,
  linked = false,
  inCollapsed = false
): ReactNode {
  return nodes.map((node, i) => {
    if (typeof node === 'string') return node
    const refCard = !linked ? standaloneInternalLink(node, id) : null
    if (refCard) {
      return <NoteLink
        key={i}
        href={canonical(refCard.noteId)}
        preview={refPreview(refCard.noteId, refCard.noteTitle, refCard.noteDate)}
        className="dd-note-ref-card not-prose"
      >
        <span className="dd-note-ref-card-title">{refCard.noteTitle}</span>
        <span className="dd-note-ref-card-meta">
          Заметка №{refCard.noteId}{refCard.noteDate ? ` · ${noteDate(refCard.noteDate)}` : ''}
        </span>
      </NoteLink>
    }
    const nextCollapsed =
      inCollapsed ||
      node.tag === 'spoiler' ||
      node.tag === 'collapsed' ||
      (node.tag === 'details' && !node.open)
    const children = render(node.children, id, remaining, imgState, false, linked || node.tag === 'a', nextCollapsed)
    if (node.tag === 'hashtag' && !linked) {
      const label = nodeText(node.children)
      const tag = label.startsWith('#') && normalizeNoteTag(label.slice(1))
      if (tag) {
        remaining.delete(tag)
        return <Link key={i} className="dd-note-hashtag" prefetch={false} href={notesUrl(tag)}>{children}</Link>
      }
    }
    if (node.file && /^[a-f0-9]{64}$/.test(node.file)) {
      const src = '/api/notes/' + id + '/' + node.file
      if (node.tag === 'image') {
        const alt = 'Иллюстрация к заметке №' + id
        const isLeadImage = !inCollapsed && !imgState.seen
        if (!inCollapsed) imgState.seen = true
        return <a key={i} className="dd-note-image" href={src}
          aria-label="Увеличить иллюстрацию" aria-haspopup="dialog" target="_blank" rel="noopener">
          {isLeadImage
            ? <NoteImage src={src} thumbSrc={src + '?thumb=1'} alt={alt} />
            : <img loading="lazy" src={src} alt={alt} />}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6M7 10h6m-3-3v6" />
          </svg>
        </a>
      }
      if (node.tag === 'video') return <video key={i} playsInline controls preload="metadata" src={src} />
      if (node.tag === 'audio') return <audio key={i} controls preload="none" src={src} />
      return <a key={i} download href={src}>Скачать вложение</a>
    }
    if (top && i === 0 && node.tag === 'h2') return <h1 key={i}>{children}</h1>
    switch (node.tag) {
      case 'a': {
        if (linked) return children
        if (isValidNoteRefId(node.noteId) && node.noteId !== id) {
          const rawText = nodeText(node.children).trim()
          const safeTitle = isNonEmptyNoteTitle(node.noteTitle) ? node.noteTitle.trim() : null
          const safeRefDate = isValidNoteRefDate(node.noteDate) ? node.noteDate : null
          const preview = refPreview(node.noteId, safeTitle, safeRefDate)
          if (safeTitle && isBareTelegramNoteUrl(rawText)) {
            return <NoteLink key={i} href={canonical(node.noteId)} preview={preview} className="dd-note-ref-inline"
              title={`Заметка №${node.noteId}`}>«{safeTitle}»</NoteLink>
          }
          return <NoteLink key={i} href={canonical(node.noteId)} preview={preview}
            title={safeTitle ? `${safeTitle} · №${node.noteId}` : `Заметка №${node.noteId}`}>{children}</NoteLink>
        }
        return node.href && /^(https?:\/\/|mailto:|tel:)/i.test(node.href)
          ? <a key={i} href={node.href}>{children}</a> : children
      }
      case 'p': return <div className="dd-note-paragraph" key={i}>{children}</div>
      case 'hr': return <hr key={i} />
      case 'ol': return <ol key={i} start={node.start} reversed={node.reversed}>{children}</ol>
      case 'li': return <li key={i} value={node.value}>{children}</li>
      case 'td': case 'th': return createElement(node.tag, { key:i, colSpan:node.colspan, rowSpan:node.rowspan }, children)
      case 'spoiler': case 'collapsed': return <details key={i}><summary>Показать текст</summary>{children}</details>
      case 'details': return <details key={i} open={node.open}>{children}</details>
      default: return createElement(tags.has(node.tag) ? node.tag : 'span', { key:i }, children)
    }
  })
}

export default async function NotePage(props: Props) {
  const n = await loadNote(props)
  const remaining = new Set(n.tags)
  const content = render(n.body, n.id, remaining, { seen: false }, true)
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: n.title, datePublished: n.publishedAt, dateModified: n.updatedAt,
    mainEntityOfPage: getSiteUrl() + canonical(n.id),
    ...(!n.attribution && { author: { '@type':'Person', name:'Денис Киселёв', url:getSiteUrl() + '/ru/about' } })
  }
  const safeLinks = n.links.flatMap((l) => {
    const href = sanitizeSocialHref(l.url)
    return href ? [{ label: l.label, href }] : []
  })
  return <main className="dd-notes">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <nav className="dd-note-meta"><NoteLink href="/ru/notes">← Заметки</NoteLink> · <time dateTime={n.publishedAt}>{noteDate(n.publishedAt)}</time> · №{n.id}</nav>
    <article aria-label={n.title}>
      {n.attribution && <p className="dd-note-meta">{n.attribution}</p>}
      <NoteBody key={n.id}>{content}</NoteBody>
      {remaining.size > 0 && <nav className="dd-tags" aria-label="Теги заметки">
        {[...remaining].map(tag => <Link className="dd-tag" key={tag} prefetch={false} href={notesUrl(tag)}>#{tag}</Link>)}
      </nav>}
      {n.simplified && <p className="dd-note-meta">Часть оформления или вложений доступна только в Telegram.</p>}
      {safeLinks.length > 0 && (
        <footer className="dd-note-links not-prose" aria-label="Эта заметка на других площадках">
          <p className="dd-note-links-label">Эта заметка на других площадках</p>
          <div className="dd-note-links-list">
            {safeLinks.map((l) => {
              const iconPath = getSocialIconPath(l.label, l.href)
              return (
                <a
                  key={`${l.label}-${l.href}`}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dd-social-chip"
                >
                  {iconPath && (
                    <img
                      src={iconPath}
                      width={14}
                      height={14}
                      alt=""
                      aria-hidden="true"
                      className="dd-social-icon"
                    />
                  )}
                  <span>{l.label}</span>
                </a>
              )
            })}
          </div>
        </footer>
      )}
    </article>
  </main>
}
