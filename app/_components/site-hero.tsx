import Link from 'next/link'
import { type SiteLocale } from '@/lib/site-config'

type SiteHeroProps = {
  locale: SiteLocale
}

export function SiteHero({ locale }: SiteHeroProps) {
  if (locale === 'en') {
    return (
      <section className="dd-hero not-prose" aria-label="Introduction">
        <h1>Denis Kiselev</h1>
        <p className="dd-hero-role">Serial entrepreneur &amp; AI expert · deksden.com</p>
        <p className="dd-hero-lead">
          I build AI-driven business systems, advise founders and executives, and train teams. Having implemented AI across diverse industries, I look at workflows from real P&amp;L and operations — not just technology.
        </p>
        <div className="dd-hero-actions">
          <Link href="/ru/notes" className="dd-btn-primary">
            Read notes (RU)
          </Link>
          <Link href="/en/about" className="dd-hero-secondary">
            About me
          </Link>
          <a
            href="https://t.me/deksden"
            target="_blank"
            rel="noopener noreferrer"
            className="dd-hero-secondary"
          >
            Contact on Telegram
          </a>
        </div>
      </section>
    )
  }

  return (
    <section className="dd-hero not-prose" aria-label="Представление">
      <h1>Денис Киселёв</h1>
      <p className="dd-hero-role">Серийный предприниматель и ИИ-эксперт · deksden.com</p>
      <p className="dd-hero-lead">
        Делаю ИИ-решения для бизнеса, консультирую руководителей и обучаю команды. За плечами внедрения в разных отраслях, поэтому смотрю на любую задачу со стороны денег и живых процессов компании.
      </p>
      <div className="dd-hero-actions">
        <Link href="/ru/notes" className="dd-btn-primary">
          Читать заметки
        </Link>
        <Link href="/ru/about" className="dd-hero-secondary">
          Обо мне
        </Link>
        <a
          href="https://t.me/deksden"
          target="_blank"
          rel="noopener noreferrer"
          className="dd-hero-secondary"
        >
          Написать в Telegram
        </a>
      </div>
    </section>
  )
}
