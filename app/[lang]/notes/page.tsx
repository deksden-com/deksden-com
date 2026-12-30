import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { feed, noteDate } from '@/lib/bloggy-notes'
import './notes.css'

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ page?: string }>
}
const url = (page: number) => '/ru/notes' + (page > 1 ? '?page=' + page : '')

async function pageNumber({ searchParams, params }: Props) {
  const { page = '1' } = await searchParams
  if (typeof page !== 'string' || !/^[1-9]\d{0,5}$/.test(page)) notFound()
  const { lang } = await params
  if (lang === 'en') redirect(url(Number(page)))
  if (lang !== 'ru') notFound()
  return Number(page)
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  // Nextra also calls this with an empty object when building its static page map.
  if (!props.params) return { title: 'Заметки' }
  const page = await pageNumber(props)
  return {
    title: 'Заметки' + (page > 1 ? ' · ' + page : ''),
    description: 'DEKSDEN notes. Заметки Дениса Киселёва об ИИ, разработке и инструментах.',
    alternates: { canonical: url(page) }
  }
}

export default async function Notes(props: Props) {
  const page = await pageNumber(props)
  const data = await feed(page)
  if (!data || (page > 1 && !data.items.length)) notFound()
  return <main className="dd-notes">
    <h1>Заметки</h1>
    <p className="dd-note-meta">DEKSDEN notes · {data.total.toLocaleString('ru-RU')} публикаций</p>
    {data.items.map(item => <article className="dd-note-preview" key={item.id}>
      <time dateTime={item.publishedAt} className="dd-note-meta">{noteDate(item.publishedAt)} · №{item.id}</time>
      <h2><Link prefetch={false} href={'/ru/notes/' + item.id}>{item.title}</Link></h2>
      {item.excerpt && <p>{item.excerpt}</p>}
    </article>)}
    <nav aria-label="Страницы" className="dd-note-pages">
      {page > 1 ? <Link href={url(page - 1)}>← Новее</Link> : <span />}
      {page * data.pageSize < data.total && <Link href={url(page + 1)}>Старее →</Link>}
    </nav>
  </main>
}
