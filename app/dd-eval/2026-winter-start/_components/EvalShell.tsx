'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import { useEvalLocale } from './EvalLocaleContext'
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
  const { locale, setLocale, isEn } = useEvalLocale()
  const [theme, setTheme] = useState<ThemeMode>('system')
  const [snowEnabled, setSnowEnabled] = useState<boolean>(true)
  const [copied, setCopied] = useState<boolean>(false)
  const copyTimerRef = useRef<number | null>(null)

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
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.title =
      activePage === 'eval'
        ? isEn
          ? 'dd-eval Winter 2026: L2–L5 results, Codex vs Agy vs OpenCode & SDLC — Deksden'
          : 'dd-eval Зима 2026: результаты L2–L5, Codex vs Agy vs OpenCode и SDLC — Deksden'
        : isEn
          ? 'dd-eval Winter 2026: judge meta-eval (Claude vs Codex vs Agy) — Deksden'
          : 'dd-eval Зима 2026: мета-эвал судей (Claude vs Codex vs Agy) — Deksden'
  }, [locale, activePage, isEn])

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

  const copyShareLink = async () => {
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    url.searchParams.set('lang', locale)
    const text = url.toString()
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    if (ok) {
      setCopied(true)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const pdfHref =
    activePage === 'eval'
      ? DD_EVAL_WINTER_CONFIG.DOWNLOADS.evalPdf
      : DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgePdf
  const xlsxHref =
    activePage === 'eval'
      ? DD_EVAL_WINTER_CONFIG.DOWNLOADS.matrixXlsx
      : DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgesXlsx

  const evalHref = `${DD_EVAL_WINTER_CONFIG.ROUTES.eval}?lang=${locale}`
  const judgeHref = `${DD_EVAL_WINTER_CONFIG.ROUTES.judge}?lang=${locale}`

  return (
    <GlossaryProvider>
      <div className="ev-page">
        {/* Top Telegram Post Announcement Bar */}
        <div className="ev-tg-bar">
          <div className="ev-tg-inner">
            <div>
              {isEn ? (
                <>
                  <strong>Winter 2026:</strong> <Term id="dd-eval">dd-eval</Term> write-up (<Term id="codex">Codex</Term>,{' '}
                  <Term id="agy">Agy</Term>, and <Term id="opencode">OpenCode</Term> harnesses, <Term id="l2">L2</Term>–<Term id="l5">L5</Term> tasks, and{' '}
                  <Term id="judge">judges</Term>) on Telegram{' '}
                  <code>{DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE}</code> (RU).
                </>
              ) : (
                <>
                  <strong>Зима 2026:</strong> разбор{' '}
                  <Term id="dd-eval">dd-eval</Term> (упряжки <Term id="codex">Codex</Term>,{' '}
                  <Term id="agy">Agy</Term> и <Term id="opencode">OpenCode</Term>, задачи <Term id="l2">L2</Term>–<Term id="l5">L5</Term> и{' '}
                  <Term id="judge">судьи</Term>) в Telegram{' '}
                  <code>{DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE}</code>.
                </>
              )}
            </div>
            <a
              href={DD_EVAL_WINTER_CONFIG.TELEGRAM_POST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ev-tg-link"
            >
              <span>
                {isEn
                  ? `✈ Telegram post (${DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE})`
                  : `✈ Пост в Telegram (${DD_EVAL_WINTER_CONFIG.TELEGRAM_HANDLE})`}
              </span>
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
                href={evalHref}
                className={`ev-pill ${activePage === 'eval' ? 'active' : ''}`}
                onClick={(e) => {
                  if (activePage === 'eval') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
              >
                {isEn ? 'Eval Matrix' : 'Матрица эвалов'}
              </Link>
              <Link
                href={judgeHref}
                className={`ev-pill ${activePage === 'judge' ? 'active' : ''}`}
                onClick={(e) => {
                  if (activePage === 'judge') {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
              >
                {isEn ? 'Judge Meta-Eval' : 'Мета-эвал судей'}
              </Link>
              <a
                href={pdfHref}
                download
                className="ev-pill ev-dl-btn"
                title={isEn ? 'Download Russian PDF report' : 'Скачать PDF-отчёт'}
              >
                {isEn ? '↓ PDF (RU)' : '↓ PDF'}
              </a>
              <a
                href={xlsxHref}
                download
                className="ev-pill ev-dl-btn"
                title={isEn ? 'Download Russian XLSX workbook' : 'Скачать таблицу XLSX'}
              >
                {isEn ? '↓ XLSX (RU)' : '↓ XLSX'}
              </a>
            </div>

            <div className="ev-nav-right">
              <div className="ev-row" role="group" aria-label="Language">
                {(['en', 'ru'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    className={`ev-pill ev-pill-compact ${locale === lang ? 'active' : ''}`}
                    aria-pressed={locale === lang}
                    title={lang === 'en' ? 'Switch language to English' : 'Switch language to Russian'}
                    onClick={() => setLocale(lang)}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${copied ? 'active' : ''}`}
                onClick={copyShareLink}
                title={
                  isEn
                    ? `Copy shareable ${locale.toUpperCase()} link with current filters`
                    : 'Скопировать ссылку с текущим языком и фильтрами'
                }
              >
                {copied ? (isEn ? '✓ Copied' : '✓ Скопировано') : isEn ? '🔗 Link' : '🔗 Ссылка'}
              </button>
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${snowEnabled ? 'active' : ''}`}
                onClick={toggleSnow}
                title={isEn ? 'Toggle snow and snowdrifts' : 'Включить или выключить снег и сугробы'}
              >
                ❄ {snowEnabled ? (isEn ? 'Snow' : 'Снег') : isEn ? 'No snow' : 'Без снега'}
              </button>
              <div
                className="ev-row"
                role="group"
                aria-label={isEn ? 'Display theme' : 'Тема отображения'}
              >
                {(['light', 'dark', 'system'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={`ev-pill ev-pill-compact ${theme === mode ? 'active' : ''}`}
                    onClick={() => applyTheme(mode)}
                  >
                    {mode === 'light'
                      ? isEn
                        ? 'Light'
                        : 'Светлая'
                      : mode === 'dark'
                        ? isEn
                          ? 'Dark'
                          : 'Тёмная'
                        : isEn
                          ? 'Auto'
                          : 'Авто'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${showHelp ? 'active' : ''}`}
                onClick={onToggleHelp}
              >
                {showHelp
                  ? isEn
                    ? 'Help: on'
                    : 'Справки: вкл'
                  : isEn
                    ? 'Help: off'
                    : 'Справки: скрыты'}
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
            <WinterBlueprintBanner activePage={activePage} isEn={isEn} />
          )}

          {children}
        </main>

        <footer className="ev-footer">
          <div>
            {isEn ? (
              <>
                © 2026 Deksden · Series <code>dd-eval / 2026-winter-start</code> · Terms with{' '}
                <Term id="dd-eval">dotted underline</Term> are clickable (hover on desktop).
              </>
            ) : (
              <>
                © 2026 Deksden · Серия{' '}
                <code>dd-eval / 2026-winter-start</code> · Термины с{' '}
                <Term id="dd-eval">пунктиром</Term> кликабельны (на десктопе — hover).
              </>
            )}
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
              {isEn ? 'Back to deksden.com' : 'На главную deksden.com'}
            </Link>
          </div>
        </footer>

        <SnowdriftsCanvas enabled={snowEnabled} />
      </div>
    </GlossaryProvider>
  )
}

function WinterBlueprintBanner({ activePage, isEn }: { activePage: 'eval' | 'judge'; isEn: boolean }) {
  return (
    <div className="ev-hero-visual" style={{ padding: '10px 14px' }}>
      <div className="ev-between" style={{ alignItems: 'center' }}>
        <div style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
          <strong style={{ color: 'var(--ev-fg)' }}>
            {activePage === 'eval'
              ? isEn
                ? 'dd-eval · Winter 2026 · Isolated L2–L5 worktrees'
                : 'dd-eval · Зима 2026 · Изолированные ворктри L2–L5'
              : isEn
                ? 'dd-eval · Winter 2026 · Judge comparison (276 verdicts, L2–L5)'
                : 'dd-eval · Зима 2026 · Сравнение судей (276 вердиктов, L2–L5)'}
          </strong>{' '}
          {isEn ? (
            <>
              — hover over an <span style={{ borderBottom: '1.5px dotted var(--ev-primary)' }}>underlined term</span> (tap on mobile) to inspect its definition.
            </>
          ) : (
            <>
              — наведите на <span style={{ borderBottom: '1.5px dotted var(--ev-primary)' }}>подчёркнутый термин</span> (на телефоне нажмите), чтобы посмотреть определение.
            </>
          )}
        </div>
        <span className="ev-badge ev-soft-primary">v3 · Winter Benchmark</span>
      </div>
    </div>
  )
}
