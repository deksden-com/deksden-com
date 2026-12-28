'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { GlossaryProvider } from './GlossaryContext'
import { SnowdriftsCanvas } from './SnowdriftsCanvas'
import { Term } from './Term'

export type ThemeMode = 'light' | 'dark' | 'system'

interface EvalShellProps {
  activePage: 'eval' | 'judge'
  heroImageSrc?: string | null
  heroImageAlt?: string
  showHelp: boolean
  onToggleHelp: () => void
  children: ReactNode
}

export function EvalShell({
  activePage,
  heroImageSrc,
  heroImageAlt,
  showHelp,
  onToggleHelp,
  children,
}: EvalShellProps) {
  const [theme, setTheme] = useState<ThemeMode>('system')
  const [snowEnabled, setSnowEnabled] = useState<boolean>(true)

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('dd_eval_report_theme') as ThemeMode | null
      if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system') {
        setTheme(savedTheme)
      }
      const savedSnow = localStorage.getItem('dd_eval_snow')
      if (savedSnow === '0') setSnowEnabled(false)
    } catch {
      // ignore storage errors
    }
  }, [])

  const applyTheme = (mode: ThemeMode) => {
    setTheme(mode)
    if (mode === 'light' || mode === 'dark') {
      document.documentElement.setAttribute('data-theme', mode)
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    try {
      localStorage.setItem('dd_eval_report_theme', mode)
    } catch {
      // ignore
    }
  }

  const toggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev
      try {
        localStorage.setItem('dd_eval_snow', next ? '1' : '0')
      } catch {
        // ignore
      }
      return next
    })
  }

  const pdfHref =
    activePage === 'eval'
      ? DD_EVAL_WINTER_CONFIG.DOWNLOADS.evalPdf
      : DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgePdf
  const xlsxHref =
    activePage === 'eval'
      ? DD_EVAL_WINTER_CONFIG.DOWNLOADS.matrixXlsx
      : DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgesXlsx

  return (
    <GlossaryProvider>
      <div className="ev-page">
        {/* Top Telegram Post Announcement Bar */}
        <div className="ev-tg-bar">
          <div className="ev-tg-inner">
            <div>
              <strong>Зима 2026:</strong> разбор{' '}
              <Term id="dd-eval">dd-eval</Term> (упряжки <Term id="codex">Codex</Term>,{' '}
              <Term id="agy">Agy</Term> и <Term id="opencode">OpenCode</Term>, задачи <Term id="l2">L2</Term>–<Term id="l5">L5</Term> и{' '}
              <Term id="judge">судьи</Term>) в Telegram{' '}
              <code>{DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE}</code>.
            </div>
            <a
              href={DD_EVAL_WINTER_CONFIG.TELEGRAM_POST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-tg-link"
            >
              <span>✈ Пост в Telegram ({DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE})</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Sticky Sub-Header Navigation & Downloads */}
        <header className="ev-topbar">
          <div className="ev-topbar-inner">
            <div className="ev-nav-left">
              <Link href={DD_EVAL_WINTER_CONFIG.ROUTES.siteHome} className="ev-brand-link">
                deksden.com
              </Link>
              <Link
                href={DD_EVAL_WINTER_CONFIG.ROUTES.eval}
                className={`ev-pill ${activePage === 'eval' ? 'active' : ''}`}
              >
                Матрица эвалов
              </Link>
              <Link
                href={DD_EVAL_WINTER_CONFIG.ROUTES.judge}
                className={`ev-pill ${activePage === 'judge' ? 'active' : ''}`}
              >
                Мета-эвал судей
              </Link>
              <a href={pdfHref} download className="ev-pill ev-dl-btn">
                ↓ PDF
              </a>
              <a href={xlsxHref} download className="ev-pill ev-dl-btn">
                ↓ XLSX
              </a>
            </div>

            <div className="ev-nav-right">
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${snowEnabled ? 'active' : ''}`}
                onClick={toggleSnow}
                title="Включить или выключить снег и сугробы"
              >
                ❄ {snowEnabled ? 'Снег' : 'Без снега'}
              </button>
              <div className="ev-row" role="group" aria-label="Тема отображения">
                {(['light', 'dark', 'system'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={`ev-pill ev-pill-compact ${theme === mode ? 'active' : ''}`}
                    onClick={() => applyTheme(mode)}
                  >
                    {mode === 'light' ? 'Светлая' : mode === 'dark' ? 'Тёмная' : 'Авто'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${showHelp ? 'active' : ''}`}
                onClick={onToggleHelp}
              >
                {showHelp ? 'Справки: вкл' : 'Справки: скрыты'}
              </button>
            </div>
          </div>
        </header>

        <main className="ev-container">
          {heroImageSrc ? (
            <div className="ev-hero-visual">
              <img src={heroImageSrc} alt={heroImageAlt || 'dd-eval Winter 2026'} className="ev-hero-img" />
            </div>
          ) : (
            <WinterBlueprintBanner activePage={activePage} />
          )}

          {children}
        </main>

        <footer className="ev-footer">
          <div>
            © 2026 Deksden · Серия{' '}
            <code>dd-eval / 2026-winter-start</code> · Термины с{' '}
            <Term id="dd-eval">пунктиром</Term> кликабельны (на десктопе — hover).
          </div>
          <div className="ev-row">
            <a
              href={DD_EVAL_WINTER_CONFIG.TELEGRAM_POST_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ev-primary)', fontWeight: 600 }}
            >
              Telegram {DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE} ↗
            </a>
            <span>·</span>
            <Link href={DD_EVAL_WINTER_CONFIG.ROUTES.siteHome} style={{ color: 'var(--ev-fg)' }}>
              На главную deksden.com
            </Link>
          </div>
        </footer>

        <SnowdriftsCanvas enabled={snowEnabled} />
      </div>
    </GlossaryProvider>
  )
}

function WinterBlueprintBanner({ activePage }: { activePage: 'eval' | 'judge' }) {
  return (
    <div className="ev-hero-visual" style={{ padding: '10px 14px' }}>
      <div className="ev-between" style={{ alignItems: 'center' }}>
        <div style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
          <strong style={{ color: 'var(--ev-fg)' }}>
            {activePage === 'eval'
              ? 'dd-eval · Зима 2026 · Изолированные ворктри L2–L5'
              : 'dd-eval · Зима 2026 · Сравнение судей (255 вердиктов, L2–L5)'}
          </strong>{' '}
          — наведите на <span style={{ borderBottom: '1.5px dotted var(--ev-primary)' }}>подчёркнутый термин</span> (на телефоне нажмите), чтобы посмотреть определение.
        </div>
        <span className="ev-badge ev-soft-primary">v3 · Winter Benchmark</span>
      </div>
    </div>
  )
}
