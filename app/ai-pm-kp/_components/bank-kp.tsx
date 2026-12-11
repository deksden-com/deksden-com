'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  AI_PM_KP_DATA,
  type DomainId,
  type FlowCount,
  type PackageId,
} from '../_lib/data'

const NAV_SECTIONS = [
  { id: 'overview', label: 'Обзор предложения' },
  { id: 'tool-frame', label: '7 свойств инструмента' },
  { id: 'modules', label: 'Карта знаний (8 мод.)' },
  { id: 'workshop', label: 'Примеры кейсов' },
  { id: 'formats', label: 'Форматы и Adaptigen' },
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
    ta.setSelectionRange(0, text.length)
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

function buildInitialBooleanMap(ids: string[], defaultValue: boolean): Record<string, boolean> {
  const map: Record<string, boolean> = {}
  for (const id of ids) {
    map[id] = defaultValue
  }
  return map
}

export function BankKp() {
  const [expandedTools, setExpandedTools] = useState<Record<string, boolean>>(() =>
    buildInitialBooleanMap(
      AI_PM_KP_DATA.toolProperties.map((p) => p.id),
      false
    )
  )
  const [selectedModules, setSelectedModules] = useState<Record<string, boolean>>(() =>
    buildInitialBooleanMap(
      AI_PM_KP_DATA.curriculumModules.map((m) => m.id),
      true
    )
  )
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() =>
    buildInitialBooleanMap(
      AI_PM_KP_DATA.curriculumModules.map((m) => m.id),
      false
    )
  )
  const [domainId, setDomainId] = useState<DomainId>('retail')
  const [workshopDetailsOpen, setWorkshopDetailsOpen] = useState(false)
  const [adaptigenPilotOpen, setAdaptigenPilotOpen] = useState(false)
  const [adaptigenSecOpen, setAdaptigenSecOpen] = useState(false)

  const [selectedPkgId, setSelectedPkgId] = useState<PackageId>('core')
  const [flowCount, setFlowCount] = useState<FlowCount>(1)
  const [activeNavId, setActiveNavId] = useState<string>('overview')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyTimerRef = useRef<number | null>(null)

  const repeatCount = flowCount - 1

  const checkedModulesList = useMemo(
    () => AI_PM_KP_DATA.curriculumModules.filter((m) => selectedModules[m.id]),
    [selectedModules]
  )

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

  function toggleAllTools(expand: boolean) {
    setExpandedTools(
      buildInitialBooleanMap(
        AI_PM_KP_DATA.toolProperties.map((p) => p.id),
        expand
      )
    )
  }

  function toggleAllModules(expand: boolean) {
    setExpandedModules(
      buildInitialBooleanMap(
        AI_PM_KP_DATA.curriculumModules.map((m) => m.id),
        expand
      )
    )
  }

  function selectAllModules() {
    setSelectedModules(
      buildInitialBooleanMap(
        AI_PM_KP_DATA.curriculumModules.map((m) => m.id),
        true
      )
    )
  }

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
      `Приоритетные модули (${checkedModulesList.length} из ${AI_PM_KP_DATA.curriculumModules.length}):`,
      ...(checkedModulesList.length > 0
        ? checkedModulesList.map((m) => `- ${m.code}: ${m.title.replace(/`/g, '')}`)
        : ['- Не выбраны (будут определены перед запуском)']),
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

        <div className="kp-rail-summary" aria-label="Текущий расчёт">
          <div className="kp-rail-stat-row">
            <span>Пакет</span>
            <strong>{pricing.pkg.name}</strong>
          </div>
          <div className="kp-rail-stat-row">
            <span>Модули</span>
            <strong className="kp-mono">
              {checkedModulesList.length} из {AI_PM_KP_DATA.curriculumModules.length}
            </strong>
          </div>
          <div className="kp-rail-stat-row">
            <span>Потоки</span>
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
            <a href="#modules" className="kp-btn kp-btn-primary">
              Открыть карту из 8 модулей
            </a>
            <a href="#packages" className="kp-btn">
              Рассчитать пакет и потоки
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

        {/* Section 1: 7 Tool Properties */}
        <section id="tool-frame" className="kp-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Методика</div>
              <h2>Семь свойств рабочего инструмента</h2>
              <p className="kp-section-desc">
                Собрать прототип агента можно за вечер, но в прод доходят единицы: модель путает
                цифры, подгоняет тесты или не проходит ИБ. Ниже — короткая рамка, на которой
                держится вся программа. Подробности раскрываются по клику.
              </p>
            </div>
            <div className="kp-toolbar-actions">
              <button
                type="button"
                className="kp-btn kp-btn-sm"
                onClick={() => toggleAllTools(true)}
              >
                Раскрыть все
              </button>
              <button
                type="button"
                className="kp-btn kp-btn-sm"
                onClick={() => toggleAllTools(false)}
              >
                Свернуть все
              </button>
            </div>
          </div>

          <div className="kp-tools-grid">
            {AI_PM_KP_DATA.toolProperties.map((prop, idx) => {
              const isOpen = Boolean(expandedTools[prop.id])
              return (
                <article
                  key={prop.id}
                  className={`kp-panel kp-tool-card ${
                    idx === AI_PM_KP_DATA.toolProperties.length - 1 ? 'kp-tool-card-wide' : ''
                  }`}
                >
                  <div className="kp-tool-head">
                    <div className="kp-tool-id-group">
                      <span className="kp-tool-num kp-mono">{prop.num}</span>
                      <span className="kp-tool-question">{prop.question}</span>
                    </div>
                    <button
                      type="button"
                      className="kp-toggle-btn"
                      aria-expanded={isOpen}
                      aria-controls={`tool-panel-${prop.id}`}
                      onClick={() =>
                        setExpandedTools((prev) => ({ ...prev, [prop.id]: !prev[prop.id] }))
                      }
                    >
                      {isOpen ? 'Свернуть' : 'Подробнее'}
                    </button>
                  </div>

                  <h3>{prop.title}</h3>
                  <p className="kp-tool-short">{renderInlineCode(prop.shortNote)}</p>

                  <div
                    id={`tool-panel-${prop.id}`}
                    hidden={!isOpen}
                    className="kp-details-panel kp-tool-meta"
                  >
                    <div>
                      <strong>Почему важно: </strong>
                      {renderInlineCode(prop.whyImportant)}
                    </div>
                    <div>
                      <strong>Что забирает участник: </strong>
                      {renderInlineCode(prop.outcome)}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Section 2: Curriculum Knowledge/Skill Map */}
        <section id="modules" className="kp-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Карта знаний и навыков</div>
              <h2>Восемь модулей: выбирайте нужную глубину под команду</h2>
              <p className="kp-section-desc">
                На верхнем уровне — краткая суть каждого блока. Отмечайте галочкой приоритетные
                модули для вашей группы и раскрывайте детали там, где нужно сравнение моделей,
                стека или механик.
              </p>
            </div>
          </div>

          <div className="kp-panel kp-modules-bar">
            <div className="kp-modules-count">
              Отмечено для программы:{' '}
              <span className="kp-mono">
                {checkedModulesList.length} из {AI_PM_KP_DATA.curriculumModules.length}
              </span>
            </div>
            <div className="kp-toolbar-actions">
              {checkedModulesList.length < AI_PM_KP_DATA.curriculumModules.length && (
                <button type="button" className="kp-btn kp-btn-sm" onClick={selectAllModules}>
                  Отметить все
                </button>
              )}
              <button
                type="button"
                className="kp-btn kp-btn-sm"
                onClick={() => toggleAllModules(true)}
              >
                Раскрыть все детали
              </button>
              <button
                type="button"
                className="kp-btn kp-btn-sm"
                onClick={() => toggleAllModules(false)}
              >
                Свернуть все
              </button>
            </div>
          </div>

          <div className="kp-modules-list">
            {AI_PM_KP_DATA.curriculumModules.map((mod) => {
              const isChecked = Boolean(selectedModules[mod.id])
              const isOpen = Boolean(expandedModules[mod.id])

              return (
                <article
                  key={mod.id}
                  className={`kp-panel kp-module-card ${!isChecked ? 'is-unchecked' : ''}`}
                >
                  <div className="kp-module-top">
                    <div className="kp-module-left">
                      <label className="kp-module-check-label">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          aria-label={`Включить ${mod.code}: ${mod.title.replace(/`/g, '')}`}
                          onChange={() =>
                            setSelectedModules((prev) => ({
                              ...prev,
                              [mod.id]: !prev[mod.id],
                            }))
                          }
                        />
                        <span>Включить</span>
                      </label>
                      <span className="kp-module-code kp-mono">{mod.code}</span>
                      <span className="kp-module-tag">{mod.audienceTag}</span>
                    </div>

                    <button
                      type="button"
                      className="kp-toggle-btn"
                      aria-expanded={isOpen}
                      aria-controls={`mod-panel-${mod.id}`}
                      onClick={() =>
                        setExpandedModules((prev) => ({
                          ...prev,
                          [mod.id]: !prev[mod.id],
                        }))
                      }
                    >
                      {isOpen ? 'Свернуть детали' : 'Подробнее и темы'}
                    </button>
                  </div>

                  <h3>{renderInlineCode(mod.title)}</h3>
                  <p className="kp-module-oneliner">{renderInlineCode(mod.oneLiner)}</p>

                  <div
                    id={`mod-panel-${mod.id}`}
                    hidden={!isOpen}
                    className="kp-details-panel kp-module-details"
                  >
                    <ul className="kp-bullet-list">
                      {mod.details.map((line) => (
                        <li key={line}>{renderInlineCode(line)}</li>
                      ))}
                    </ul>

                    {mod.table && (
                      <div className="kp-table-box">
                        <div className="kp-table-caption">{mod.table.caption}</div>
                        <div className="kp-table-wrap">
                          <table className="kp-table" aria-label={mod.table.caption}>
                          <thead>
                            <tr>
                              {mod.table.headers.map((header) => (
                                <th key={header}>{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {mod.table.rows.map((row) => (
                              <tr key={row[0]}>
                                {row.map((cell, cellIdx) => (
                                  <td key={`${row[0]}-${cellIdx}`}>
                                    {cellIdx === 0 ? (
                                      <strong>{renderInlineCode(cell)}</strong>
                                    ) : (
                                      renderInlineCode(cell)
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        </div>
                      </div>
                    )}

                    <div className="kp-module-foot">
                      <div>
                        <strong>Живое демо на экране</strong>
                        <span>{renderInlineCode(mod.demo)}</span>
                      </div>
                      <div>
                        <strong>Что забирает участник</strong>
                        <span>{renderInlineCode(mod.artifact)}</span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Section 3: Workshop Domain Examples (Compact + Expandable) */}
        <section id="workshop" className="kp-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Практикум для команды</div>
              <h2>Примеры банковских кейсов для воркшопа</h2>
              <p className="kp-section-desc">
                На одном продукте проходим оба шага: личную работу PM в упряжке и схему встроенного
                ассистента с приёмкой качества.
              </p>
            </div>
          </div>

          <div className="kp-callout-note">{AI_PM_KP_DATA.workshopNote}</div>

          <div className="kp-tabs" role="tablist" aria-label="Примеры доменов воркшопа">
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
                  <div>
                    <h3>{domain.productName}</h3>
                    <p>
                      <strong>Данные стенда: </strong>
                      {renderInlineCode(domain.inputs)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="kp-toggle-btn"
                    aria-expanded={workshopDetailsOpen}
                    aria-controls={`workshop-act-a-${id} workshop-act-b-${id}`}
                    onClick={() => setWorkshopDetailsOpen((prev) => !prev)}
                  >
                    {workshopDetailsOpen
                      ? 'Свернуть шаги и тесты'
                      : 'Показать шаги и «злые» тесты'}
                  </button>
                </div>

                <div className="kp-acts-grid">
                  <div className="kp-act-box">
                    <h4>Акт А · Рабочее место PM (готовая упряжка)</h4>
                    <p className="kp-act-summary">{renderInlineCode(domain.actASummary)}</p>

                    <div
                      id={`workshop-act-a-${id}`}
                      hidden={!workshopDetailsOpen}
                      className="kp-details-panel kp-act-details"
                    >
                      <ul className="kp-bullet-list">
                        {domain.actASteps.map((s) => (
                          <li key={s}>{renderInlineCode(s)}</li>
                        ))}
                      </ul>
                      <div className="kp-act-output">{renderInlineCode(domain.actAOutput)}</div>
                    </div>
                  </div>

                  <div className="kp-act-box">
                    <h4>Акт Б · Встроенный ассистент и приёмка</h4>
                    <p className="kp-act-summary">{renderInlineCode(domain.actBSummary)}</p>

                    <div
                      id={`workshop-act-b-${id}`}
                      hidden={!workshopDetailsOpen}
                      className="kp-details-panel kp-act-details"
                    >
                      <div className="kp-tracks-mini">
                        <div className="kp-track-pill">
                          <strong>Трек «PM-Архитектор» (без кода)</strong>
                          <span>{renderInlineCode(domain.architectTrack)}</span>
                        </div>
                        <div className="kp-track-pill">
                          <strong>Трек «PM-Практик» (упряжка / SDK / Playwright)</strong>
                          <span>{renderInlineCode(domain.practitionerTrack)}</span>
                        </div>
                      </div>
                      <div className="kp-evil-title">Примеры «злых» тестов Golden Dataset</div>
                      <ul className="kp-bullet-list">
                        {domain.evilCases.map((c) => (
                          <li key={c}>{renderInlineCode(c)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </section>

        {/* Section 4: Modular Delivery Formats + Adaptigen Pilot */}
        <section id="formats" className="kp-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Форматы обучения</div>
              <h2>Как собираем обучение: лекции, видео, Adaptigen и воркшопы</h2>
              <p className="kp-section-desc">
                Теорию выносим в короткие видео с материалами, а живое время оставляем под демо,
                разборы вопросов (`AMA`) и совместную практику на кейсах.
              </p>
            </div>
          </div>

          <div className="kp-formats-grid">
            {AI_PM_KP_DATA.deliveryFormats.map((fmt) => (
              <div key={fmt.id} className="kp-panel kp-format-card">
                <div className="kp-format-head">
                  <span className="kp-format-step">{fmt.step}</span>
                  <span className="kp-format-timing">{fmt.timing}</span>
                </div>
                <h3>{renderInlineCode(fmt.title)}</h3>
                <p>{renderInlineCode(fmt.summary)}</p>
              </div>
            ))}
          </div>

          <div className="kp-accordions">
            <div className="kp-panel kp-accordion-card">
              <div className="kp-accordion-head">
                <h3>Экспериментальный пилот в Adaptigen Learning на 1-й группе: как устроен и что замеряем</h3>
                <button
                  type="button"
                  className="kp-toggle-btn"
                  aria-expanded={adaptigenPilotOpen}
                  aria-controls="adaptigen-pilot-panel"
                  onClick={() => setAdaptigenPilotOpen((prev) => !prev)}
                >
                  {adaptigenPilotOpen ? 'Свернуть' : 'Подробнее'}
                </button>
              </div>
              <div
                id="adaptigen-pilot-panel"
                hidden={!adaptigenPilotOpen}
                className="kp-details-panel kp-accordion-body"
              >
                <div className="kp-adaptigen-cols">
                  <div className="kp-adaptigen-sub">
                    <h4>Механика адаптивного тренажёра</h4>
                    <ul className="kp-bullet-list">
                      {AI_PM_KP_DATA.adaptigenPilot.howItWorks.map((item) => (
                        <li key={item}>{renderInlineCode(item)}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="kp-adaptigen-sub">
                    <h4>Что замеряем по итогам первой группы</h4>
                    <ul className="kp-bullet-list">
                      {AI_PM_KP_DATA.adaptigenPilot.measuredOutcomes.map((item) => (
                        <li key={item}>{renderInlineCode(item)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="kp-panel kp-accordion-card">
              <div className="kp-accordion-head">
                <h3>Условия информационной безопасности для пилота: внешний контур, 0 данных банка и 0 ПДн</h3>
                <button
                  type="button"
                  className="kp-toggle-btn"
                  aria-expanded={adaptigenSecOpen}
                  aria-controls="adaptigen-sec-panel"
                  onClick={() => setAdaptigenSecOpen((prev) => !prev)}
                >
                  {adaptigenSecOpen ? 'Свернуть' : 'Подробнее'}
                </button>
              </div>
              <div
                id="adaptigen-sec-panel"
                hidden={!adaptigenSecOpen}
                className="kp-details-panel kp-accordion-body"
              >
                <div className="kp-security-grid">
                  {AI_PM_KP_DATA.adaptigenPilot.securityBadges.map((badge) => (
                    <div key={badge.label} className="kp-security-item">
                      <strong>{renderInlineCode(badge.label)}</strong>
                      <p>{renderInlineCode(badge.detail)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Packages & Flow Calculator */}
        <section id="packages" className="kp-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Коммерческие условия</div>
              <h2>Пакеты участия и масштабирование потоков</h2>
              <p className="kp-section-desc">
                Основная работа уходит на сборку программы, стенда и материалов. Чем больше пакет,
                тем ниже ставка за встречу, а повторные потоки по готовой программе идут со скидкой{' '}
                <span className="kp-mono">{AI_PM_KP_DATA.repeatDiscountPct}%</span>.
              </p>
            </div>
          </div>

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

                  <p className="kp-pkg-fit">{renderInlineCode(pkg.audienceFit)}</p>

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

          <div className="kp-panel kp-calc-panel">
            <div className="kp-calc-grid" aria-live="polite">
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
                  Скопировать расчёт и выбранные модули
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
                Согласовать модули и даты (@deksden)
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
