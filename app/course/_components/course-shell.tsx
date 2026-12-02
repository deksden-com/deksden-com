'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { courseHref } from '../_lib/config'

interface CourseShellProps {
  accessKey: string
  pdfDownloadUrl: string
  telegramSupportUrl: string | null
  children: ReactNode
}

export function CourseShell({
  accessKey,
  pdfDownloadUrl,
  telegramSupportUrl,
  children
}: CourseShellProps) {
  const pathname = usePathname()

  const navItems = [
    { href: courseHref(accessKey), label: 'Старт и программа' },
    { href: courseHref(accessKey, '/guide'), label: 'Устройство и термины' },
    { href: courseHref(accessKey, '/workflow'), label: 'Память и пайплайны' },
    { href: courseHref(accessKey, '/prompts'), label: 'Библиотека промптов' }
  ]

  return (
    <div className="course-shell">
      <header className="course-topbar">
        <div className="course-topbar-inner">
          <Link href={courseHref(accessKey)} className="course-brand">
            <img
              src="/course-assets/images/course-logo.jpg"
              width={30}
              height={30}
              alt=""
              aria-hidden="true"
              className="course-brand-logo"
            />
            <span>ИИ-агенты · Учебный портал</span>
          </Link>

          <nav className="course-nav" aria-label="Разделы курса">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`course-nav-link ${isActive ? 'is-active' : ''}`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="course-actions">
            <a
              href={pdfDownloadUrl}
              download="ai-agents-handbook.pdf"
              className="btn btn-sm"
            >
              PDF-шпаргалка
            </a>
            {telegramSupportUrl ? (
              <a
                href={telegramSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sage btn-sm"
              >
                Чат поддержки
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <main className="course-main">{children}</main>

      <footer className="course-footer">
        <div className="course-footer-inner">
          <div>
            <strong>Закрытый учебный портал курса «ИИ-агенты для бизнеса»</strong>
            <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              Материалы доступны по прямой ссылке. Страница скрыта от поисковой
              индексации.
            </div>
          </div>
          <div className="course-actions">
            <a
              href={pdfDownloadUrl}
              download="ai-agents-handbook.pdf"
              className="btn"
            >
              Скачать A4 PDF-справочник
            </a>
            {telegramSupportUrl ? (
              <a
                href={telegramSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Задать вопрос в Telegram-чате
              </a>
            ) : (
              <span
                style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}
              >
                Ссылка на Telegram-чат выдаётся перед стартом потока
              </span>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
