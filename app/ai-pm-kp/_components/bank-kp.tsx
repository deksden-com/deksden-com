'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  AI_PM_KP_DATA,
  type DomainId,
  type FlowCount,
  type PackageId,
  type PlaneId,
} from '../_lib/data'

const NAV_SECTIONS = [
  { id: 'overview', label: 'Обзор предложения' },
  { id: 'tool-frame', label: '7 свойств инструмента' },
  { id: 'stack-planes', label: 'Две плоскости стека' },
  { id: 'program', label: 'Логика и программа' },
  { id: 'workshop', label: 'Воркшоп и кейсы' },
  { id: 'adaptigen', label: 'Пилот Adaptigen' },
  { id: 'packages', label: 'Пакеты и условия' },
]

const FLOW_OPTIONS: { count: FlowCount; label: string }[] = [
  { count: 1, label: '1 поток (пилот)' },
  { count: 2, label: '2 потока (−25% на 2-й)' },
  { count: 3, label: '3 потока (−25% на повторы)' },
]

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="kp-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={idx}>{part}</Fragment>
  })
}

function formatRub(amount: number): string {
  const rounded = Math.round(amount)
  const spaced = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
  return `${spaced}\u00A0₽`
}

function pluralizeSessions(count: number): string {
  const abs = Math.abs(count) % 100
  const mod10 = abs % 10
  if (abs >= 11 && abs <= 14) return 'встреч'
  if (mod10 === 1) return 'встреча'
  if (mod10 >= 2 && mod10 <= 4) return 'встречи'
  return 'встреч'
}

function handleHorizontalTabKeys<T extends string>(
  e: KeyboardEvent<HTMLButtonElement>,
  ids: readonly T[],
  current: T,
  onChange: (next: T) => void,
  idPrefix: string
) {
  const idx = ids.indexOf(current)
  if (idx === -1) return
  let nextIdx = idx
  if (e.key === 'ArrowRight') nextIdx = (idx + 1) % ids.length
  else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + ids.length) % ids.length
  else if (e.key === 'Home') nextIdx = 0
  else if (e.key === 'End') nextIdx = ids.length - 1
  else return

  e.preventDefault()
  const nextId = ids[nextIdx]
  onChange(nextId)
  document.getElementById(`${idPrefix}-${nextId}`)?.focus()
}

function execCommandCopy(text: string): boolean {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.left = '-9999px'
    ta.style.top = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return Boolean(ok)
  } catch {
    return false
  }
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      return execCommandCopy(text)
    }
  }
  return execCommandCopy(text)
}

export function BankKp() {
  const [planeId, setPlaneId] = useState<PlaneId>('ready')
  const [domainId, setDomainId] = useState<DomainId>('retail')
  const [selectedPkgId, setSelectedPkgId] = useState<PackageId>('core')
  const [flowCount, setFlowCount] = useState<FlowCount>(1)
  const [activeNavId, setActiveNavId] = useState<string>('overview')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyTimerRef = useRef<number | null>(null)

  const repeatCount = flowCount - 1

  const pricing = useMemo(() => {
    const pkg =
      AI_PM_KP_DATA.packages.find((item) => item.id === selectedPkgId) ??
      AI_PM_KP_DATA.packages[1]
    const repeatFactor = (100 - AI_PM_KP_DATA.repeatDiscountPct) / 100
    const repeatPrice = Math.round(pkg.priceFirst * repeatFactor)
    const total = pkg.priceFirst + (flowCount - 1) * repeatPrice
    const baseline = flowCount * pkg.priceFirst
    const repeatSavings = baseline - total
    const totalSessions = flowCount * pkg.sessions
    const totalHours = totalSessions * pkg.sessionHours
    const avgPerSession = Math.round(total / totalSessions)
    const perSessionFirst = Math.round(pkg.priceFirst / pkg.sessions)

    return {
      pkg,
      repeatPrice,
      total,
      repeatSavings,
      totalSessions,
      totalHours,
      avgPerSession,
      perSessionFirst,
    }
  }, [selectedPkgId, flowCount])

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveNavId(entry.target.id)
          }
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    const sections = document.querySelectorAll('#overview, .kp-section')
    sections.forEach((sec) => observer.observe(sec))

    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveNavId('packages')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  async function handleCopyOffer() {
    const lines = [
      `Коммерческое предложение: ${AI_PM_KP_DATA.meta.title}`,
      `${AI_PM_KP_DATA.meta.launchWindow}`,
      '',
      `Выбранный пакет: ${pricing.pkg.name}`,
      `Формат потока: ${pricing.pkg.sessions} ${pluralizeSessions(pricing.pkg.sessions)} по ${pricing.pkg.sessionHours} ч (${pricing.pkg.sessions * pricing.pkg.sessionHours} ч)`,
      `Число потоков: ${flowCount}`,
      `1-й поток: ${formatRub(pricing.pkg.priceFirst)} (${formatRub(pricing.perSessionFirst)} за встречу)`,
      ...(repeatCount > 0
        ? [
            `${repeatCount === 1 ? 'Повторный поток' : 'Повторные потоки'} (−${AI_PM_KP_DATA.repeatDiscountPct}%): ${repeatCount} × ${formatRub(pricing.repeatPrice)}`,
            `Экономия при масштабировании: ${formatRub(pricing.repeatSavings)}`,
          ]
        : []),
      `Итого: ${formatRub(pricing.total)} (${pricing.totalSessions} ${pluralizeSessions(pricing.totalSessions)} / ${pricing.totalHours} ч, в среднем ${formatRub(pricing.avgPerSession)} за встречу)`,
      `Adaptigen Learning: ${pricing.pkg.adaptigenNote}`,
      '',
      'Состав пакета:',
      ...pricing.pkg.includes.map((line) => `- ${line.replace(/`/g, '')}`),
      '',
      AI_PM_KP_DATA.legalFootnote,
    ]

    const ok = await copyTextWithFallback(lines.join('\n'))
    setCopyStatus(ok ? 'copied' : 'error')
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null
      setCopyStatus('idle')
    }, 3200)
  }

  return (
    <div className="kp-shell">
      <aside className="kp-rail" aria-label="Навигация по коммерческому предложению">
        <div className="kp-rail-brand">
          <div>
            <div className="kp-rail-title">КП · Агентные технологии</div>
            <div className="kp-rail-subtitle">Продуктовые и AI-команды</div>
          </div>
        </div>

        <nav className="kp-rail-nav">
          {NAV_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-current={activeNavId === sec.id ? 'location' : undefined}
              className={`kp-rail-link ${activeNavId === sec.id ? 'is-active' : ''}`}
            >
              {sec.label}
            </a>
          ))}
        </nav>

        <div className="kp-rail-summary" aria-label="Текущий расчёт" aria-live="polite">
          <div className="kp-rail-stat-row">
            <span>Пакет</span>
            <strong>{pricing.pkg.name}</strong>
          </div>
          <div className="kp-rail-stat-row">
            <span>Потоков</span>
            <strong className="kp-mono">
              {flowCount} ({pricing.totalHours} ч)
            </strong>
          </div>
          <div className="kp-rail-stat-row">
            <span>Итого</span>
            <strong className="kp-mono">{formatRub(pricing.total)}</strong>
          </div>
          <a
            href="https://t.me/deksden"
            target="_blank"
            rel="noopener noreferrer"
            className="kp-rail-cta"
          >
            Обсудить · @deksden
          </a>
        </div>
      </aside>

      <main className="kp-main">
        <header id="overview" className="kp-hero">
          <div className="kp-hero-top">
            <span className="kp-eyebrow">{AI_PM_KP_DATA.meta.eyebrow}</span>
            <span className="kp-launch-pill">{AI_PM_KP_DATA.meta.launchWindow}</span>
          </div>

          <h1>{AI_PM_KP_DATA.meta.title}</h1>
          <p className="kp-hero-lead">{AI_PM_KP_DATA.meta.subtitle}</p>

          <div className="kp-hero-metrics">
            {AI_PM_KP_DATA.heroMetrics.map((m) => (
              <div key={m.label} className="kp-panel kp-metric-card">
                <span className="kp-metric-value kp-mono">{m.value}</span>
                <span className="kp-metric-label">{m.label}</span>
                <span className="kp-metric-note">{m.note}</span>
              </div>
            ))}
          </div>

          <div className="kp-hero-actions">
            <a href="#packages" className="kp-btn kp-btn-primary">
              Выбрать пакет и рассчитать потоки
            </a>
            <a href="#workshop" className="kp-btn">
              Посмотреть банковский кейс воркшопа
            </a>
            <a
              href="https://t.me/deksden"
              target="_blank"
              rel="noopener noreferrer"
              className="kp-btn"
            >
              Написать Денису (@deksden)
            </a>
          </div>
        </header>

        {/* Section 1: Tool Frame */}
        <section id="tool-frame" className="kp-section">
          <div className="kp-section-kicker">Методическая рамка</div>
          <h2>Почему учим именно так: семь свойств рабочего инструмента</h2>
          <p className="kp-section-desc">
            Прототип агента сегодня собирают за вечер, но до прода доходит меньшинство пилотов:
            модель путает цифры, читит проверки, не проходит ИБ или сжигает бюджет. Поэтому фокус
            курса — не пересказ промптов, а семь опор владения технологией как инструментом.
          </p>

          <div className="kp-tools-grid">
            {AI_PM_KP_DATA.toolProperties.map((prop, idx) => (
              <article
                key={prop.num}
                className={`kp-panel kp-tool-card ${
                  idx === AI_PM_KP_DATA.toolProperties.length - 1 ? 'kp-tool-card-wide' : ''
                }`}
              >
                <div className="kp-tool-head">
                  <span className="kp-tool-num kp-mono">{prop.num}</span>
                  <span className="kp-tool-question">{prop.question}</span>
                </div>
                <h3>{prop.title}</h3>
                <div className="kp-tool-meta">
                  <div>
                    <strong>Почему важно: </strong>
                    {renderInlineCode(prop.whyImportant)}
                  </div>
                  <div>
                    <strong>На выходе у участника: </strong>
                    {renderInlineCode(prop.outcome)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 2: Stack Planes */}
        <section id="stack-planes" className="kp-section">
          <div className="kp-section-kicker">Карта технологий 2026</div>
          <h2>Две плоскости стека: для личной скорости и для прода в продукте</h2>
          <p className="kp-section-desc">
            На курсе чётко разводим готовые агентные среды (инструмент в руках человека) и
            встроенные агентные контуры внутри сервиса, показывая, что нужно нетехнарям и что
            важно инженерам.
          </p>

          <div className="kp-tabs" role="tablist" aria-label="Плоскости агентного стека">
            {(['ready', 'embedded'] as const).map((id) => {
              const plane = AI_PM_KP_DATA.stackPlanes[id]
              const selected = planeId === id
              return (
                <button
                  key={id}
                  id={`plane-tab-${id}`}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`plane-panel-${id}`}
                  className={`kp-tab-btn ${selected ? 'is-active' : ''}`}
                  onClick={() => setPlaneId(id)}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeys(e, ['ready', 'embedded'], id, setPlaneId, 'plane-tab')
                  }
                >
                  {plane.tabLabel}
                </button>
              )
            })}
          </div>

          {(['ready', 'embedded'] as const).map((id) => {
            const plane = AI_PM_KP_DATA.stackPlanes[id]
            const selected = planeId === id
            return (
              <div
                key={id}
                id={`plane-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`plane-tab-${id}`}
                hidden={!selected}
                className="kp-panel kp-plane-box"
              >
                <h3>{plane.headline}</h3>
                <p className="kp-plane-lead">{renderInlineCode(plane.lead)}</p>

                <div className="kp-cat-grid">
                  {plane.categories.map((cat) => (
                    <div key={cat.title} className="kp-cat-card">
                      <h4>{cat.title}</h4>
                      <div className="kp-cat-tools">{renderInlineCode(cat.tools)}</div>
                      <p className="kp-cat-detail">{renderInlineCode(cat.detail)}</p>
                    </div>
                  ))}
                </div>

                <div className="kp-table-wrap">
                  <table className="kp-table">
                    <thead>
                      <tr>
                        <th>Аспект работы</th>
                        <th>Для нетехнарей (PM и бизнес)</th>
                        <th>Для технарей (Tech Lead / AI Dev)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {plane.roleComparison.map((row) => (
                        <tr key={row.aspect}>
                          <td>
                            <strong>{row.aspect}</strong>
                          </td>
                          <td>{renderInlineCode(row.nonTech)}</td>
                          <td>{renderInlineCode(row.tech)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="kp-callout">{renderInlineCode(plane.bridgeNote)}</div>
              </div>
            )
          })}
        </section>

        {/* Section 3: 3-Step Cycle & Program Blocks */}
        <section id="program" className="kp-section">
          <div className="kp-section-kicker">Подача и программа</div>
          <h2>От базового модуля с демо через Adaptigen к живому воркшопу</h2>
          <p className="kp-section-desc">
            Небольшие базовые блоки дают систему и показ на экране, тренажёр выравнивает разный
            уровень группы до практики, а на воркшопе команда собирает решение руками.
          </p>

          <div className="kp-cycle-grid">
            {AI_PM_KP_DATA.learningCycle.map((step) => (
              <div key={step.step} className="kp-panel kp-cycle-card">
                <div className="kp-cycle-head">
                  <span className="kp-cycle-step">{step.step}</span>
                  <span className="kp-cycle-format">{step.format}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{renderInlineCode(step.detail)}</p>
              </div>
            ))}
          </div>

          <div className="kp-blocks-list">
            {AI_PM_KP_DATA.programBlocks.map((block) => (
              <article key={block.num} className="kp-panel kp-block-card">
                <div className="kp-block-head">
                  <span className="kp-block-num">{block.num}</span>
                  <span className="kp-block-question">{block.question}</span>
                </div>
                <h3>{block.title}</h3>
                <ul className="kp-bullet-list">
                  {block.scenarios.map((line) => (
                    <li key={line}>{renderInlineCode(line)}</li>
                  ))}
                </ul>
                <div className="kp-block-foot">
                  <div>
                    <strong>Живое демо на экране</strong>
                    <span>{renderInlineCode(block.demo)}</span>
                  </div>
                  <div>
                    <strong>Итоговый артефакт</strong>
                    <span>{renderInlineCode(block.artifact)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 4: Interactive Banking Case */}
        <section id="workshop" className="kp-section">
          <div className="kp-section-kicker">Практикум для команды</div>
          <h2>Сквозной банковский кейс воркшопа в двух доменах</h2>
          <p className="kp-section-desc">
            Работаем без банковской тайны — на открытых тарифах банков РФ и синтетических выгрузках
            обращений. На одном продукте проходим оба акта: личную работу PM в упряжке и переход
            к встроенному ассистенту с приёмкой качества.
          </p>

          <div className="kp-tabs" role="tablist" aria-label="Домен банковского кейса">
            {(['retail', 'smb'] as const).map((id) => {
              const domain = AI_PM_KP_DATA.workshopDomains[id]
              const selected = domainId === id
              return (
                <button
                  key={id}
                  id={`domain-tab-${id}`}
                  type="button"
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  aria-selected={selected}
                  aria-controls={`domain-panel-${id}`}
                  className={`kp-tab-btn ${selected ? 'is-active' : ''}`}
                  onClick={() => setDomainId(id)}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeys(e, ['retail', 'smb'], id, setDomainId, 'domain-tab')
                  }
                >
                  {domain.tabLabel}
                </button>
              )
            })}
          </div>

          {(['retail', 'smb'] as const).map((id) => {
            const domain = AI_PM_KP_DATA.workshopDomains[id]
            const selected = domainId === id
            return (
              <div
                key={id}
                id={`domain-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`domain-tab-${id}`}
                hidden={!selected}
                className="kp-panel kp-domain-card"
              >
                <div className="kp-domain-top">
                  <h3>{domain.productName}</h3>
                  <p>
                    <strong>Входные данные стенда: </strong>
                    {renderInlineCode(domain.inputs)}
                  </p>
                </div>

                <div className="kp-acts-grid">
                  <div className="kp-act-box">
                    <h4>{domain.actA.title}</h4>
                    <ul className="kp-bullet-list">
                      {domain.actA.steps.map((s) => (
                        <li key={s}>{renderInlineCode(s)}</li>
                      ))}
                    </ul>
                    <div className="kp-act-output">{renderInlineCode(domain.actA.output)}</div>
                  </div>

                  <div className="kp-act-box">
                    <h4>{domain.actB.title}</h4>
                    <div className="kp-tracks-mini">
                      <div className="kp-track-pill">
                        <strong>Трек «PM-Архитектор» (без кода)</strong>
                        <span>{renderInlineCode(domain.actB.architectTrack)}</span>
                      </div>
                      <div className="kp-track-pill">
                        <strong>Трек «PM-Практик» (упряжка / SDK)</strong>
                        <span>{renderInlineCode(domain.actB.practitionerTrack)}</span>
                      </div>
                    </div>
                    <div className="kp-evil-title">Примеры «злых» кейсов Golden Dataset</div>
                    <ul className="kp-bullet-list" style={{ marginBottom: 0 }}>
                      {domain.actB.evilCases.map((c) => (
                        <li key={c}>{renderInlineCode(c)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </section>

        {/* Section 5: Adaptigen Pilot */}
        <section id="adaptigen" className="kp-section">
          <div className="kp-section-kicker">Экспериментальный контур</div>
          <h2>{AI_PM_KP_DATA.adaptigenPilot.heading}</h2>
          <p className="kp-section-desc">{AI_PM_KP_DATA.adaptigenPilot.lead}</p>

          <div className="kp-adaptigen-grid">
            <div className="kp-panel kp-adaptigen-card">
              <h3>Как устроено углубление на платформе</h3>
              <ul className="kp-bullet-list">
                {AI_PM_KP_DATA.adaptigenPilot.howItWorks.map((item) => (
                  <li key={item}>{renderInlineCode(item)}</li>
                ))}
              </ul>

              <h3 style={{ marginTop: 18 }}>Что замеряем по итогам первой группы</h3>
              <ul className="kp-bullet-list" style={{ marginBottom: 0 }}>
                {AI_PM_KP_DATA.adaptigenPilot.measuredOutcomes.map((item) => (
                  <li key={item}>{renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>

            <div className="kp-panel kp-adaptigen-card">
              <h3>Условия контура и информационной безопасности</h3>
              <div className="kp-security-list">
                {AI_PM_KP_DATA.adaptigenPilot.securityBadges.map((badge) => (
                  <div key={badge.label} className="kp-security-item">
                    <strong>{renderInlineCode(badge.label)}</strong>
                    <p>{renderInlineCode(badge.detail)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Packages & Flow Calculator */}
        <section id="packages" className="kp-section">
          <div className="kp-section-kicker">Коммерческие условия</div>
          <h2>Пакеты участия и масштабирование потоков</h2>
          <p className="kp-section-desc">
            Основные затраты приходятся на сборку программы, стенда и материалов — поэтому при росте
            пакета снижается цена за встречу, а повторные потоки по готовой программе идут со скидкой{' '}
            <span className="kp-mono">{AI_PM_KP_DATA.repeatDiscountPct}%</span>.
          </p>

          <div className="kp-panel kp-flow-bar">
            <div className="kp-flow-label">
              <strong>Планируемое число потоков</strong>
              <span>
                Повторные группы по уже собранной программе дешевле на{' '}
                {AI_PM_KP_DATA.repeatDiscountPct}%
              </span>
            </div>
            <div className="kp-flow-buttons" role="group" aria-label="Выбор числа потоков">
              {FLOW_OPTIONS.map((opt) => (
                <button
                  key={opt.count}
                  type="button"
                  aria-pressed={flowCount === opt.count}
                  className={`kp-flow-btn ${flowCount === opt.count ? 'is-active' : ''}`}
                  onClick={() => setFlowCount(opt.count)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="kp-packages-grid">
            {AI_PM_KP_DATA.packages.map((pkg) => {
              const isSelected = selectedPkgId === pkg.id
              const perSession = Math.round(pkg.priceFirst / pkg.sessions)
              const repeatPrice = Math.round(
                pkg.priceFirst * ((100 - AI_PM_KP_DATA.repeatDiscountPct) / 100)
              )

              return (
                <article
                  key={pkg.id}
                  className={`kp-panel kp-pkg-card ${isSelected ? 'is-selected' : ''} ${
                    pkg.recommended ? 'is-recommended' : ''
                  }`}
                >
                  <div className="kp-pkg-top">
                    <span className="kp-pkg-badge">{pkg.badge}</span>
                    <span className="kp-pkg-discount">{pkg.discountVsStarter}</span>
                  </div>

                  <h3>{pkg.name}</h3>

                  <div className="kp-pkg-price-row">
                    <span className="kp-pkg-price kp-mono">{formatRub(pkg.priceFirst)}</span>
                    <span className="kp-pkg-per-session">
                      {pkg.sessions} {pluralizeSessions(pkg.sessions)} × {pkg.sessionHours} ч ·{' '}
                      <strong className="kp-mono">{formatRub(perSession)}</strong> за встречу
                    </span>
                    <span className="kp-pkg-per-session">
                      Повторный поток (−{AI_PM_KP_DATA.repeatDiscountPct}%):{' '}
                      <strong className="kp-mono">{formatRub(repeatPrice)}</strong>
                    </span>
                  </div>

                  <p className="kp-pkg-fit">{pkg.audienceFit}</p>

                  <ul className="kp-pkg-list">
                    {pkg.includes.map((item) => (
                      <li key={item}>{renderInlineCode(item)}</li>
                    ))}
                  </ul>

                  <div className="kp-pkg-adaptigen">{pkg.adaptigenNote}</div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    className={`kp-pkg-select-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setSelectedPkgId(pkg.id)}
                  >
                    {isSelected ? 'Выбран для расчёта' : 'Выбрать этот пакет'}
                  </button>
                </article>
              )
            })}
          </div>

          <div className="kp-panel kp-calc-panel" aria-live="polite">
            <div className="kp-calc-grid">
              <div className="kp-calc-item">
                <span>Выбранный формат</span>
                <strong>{pricing.pkg.name}</strong>
              </div>
              <div className="kp-calc-item">
                <span>Объём ({flowCount} пот.)</span>
                <strong className="kp-mono">
                  {pricing.totalSessions} {pluralizeSessions(pricing.totalSessions)} /{' '}
                  {pricing.totalHours} ч
                </strong>
              </div>
              <div className="kp-calc-item">
                <span>Итоговый бюджет</span>
                <strong className="kp-mono">{formatRub(pricing.total)}</strong>
              </div>
              <div className="kp-calc-item is-savings">
                <span>
                  {pricing.repeatSavings > 0
                    ? `Экономия (${formatRub(pricing.avgPerSession)}/встр.)`
                    : 'Средняя ставка за встречу'}
                </span>
                <strong className="kp-mono">
                  {pricing.repeatSavings > 0
                    ? formatRub(pricing.repeatSavings)
                    : formatRub(pricing.avgPerSession)}
                </strong>
              </div>
            </div>

            <div className="kp-calc-actions">
              <div className="kp-copy-group">
                <button type="button" className="kp-btn kp-btn-primary" onClick={handleCopyOffer}>
                  Скопировать расчёт и состав пакета
                </button>
                <span
                  role="status"
                  className={`kp-copy-status ${copyStatus === 'error' ? 'is-error' : ''}`}
                >
                  {copyStatus === 'copied'
                    ? 'Сводка скопирована в буфер обмена'
                    : copyStatus === 'error'
                      ? 'Не удалось скопировать автоматически'
                      : ''}
                </span>
              </div>

              <a
                href="https://t.me/deksden"
                target="_blank"
                rel="noopener noreferrer"
                className="kp-btn"
              >
                Согласовать даты на февраль–март (@deksden)
              </a>
            </div>

            <p className="kp-legal-footnote">{AI_PM_KP_DATA.legalFootnote}</p>
          </div>
        </section>

        <footer className="kp-footer">
          <span>
            Денис Киселёв (Deksden) · {AI_PM_KP_DATA.meta.updatedLabel} (noindex)
          </span>
          <a href="https://t.me/deksden" target="_blank" rel="noopener noreferrer">
            Telegram @deksden
          </a>
        </footer>
      </main>
    </div>
  )
}
