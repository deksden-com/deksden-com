'use client'

import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  AI_PM_KP_DATA,
  type DomainId,
  type FlowCount,
  type PackageId,
  type PresetId,
} from '../_lib/data'

const NAV_SECTIONS = [
  { id: 'approach', label: 'Подход' },
  { id: 'modules', label: 'Программа' },
  { id: 'format', label: 'Формат и кейсы' },
  { id: 'packages', label: 'Пакеты' },
  { id: 'author', label: 'Автор и старт' },
] as const

const FLOW_OPTIONS: { count: FlowCount; label: string }[] = [
  { count: 1, label: '1 поток (пилот)' },
  { count: 2, label: '2 потока (−25% на 2-й)' },
  { count: 3, label: '3 потока (−25% на повторы)' },
]

function ChevronIcon() {
  return (
    <svg
      className="kp-chevron"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AccordionCue({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="kp-acc-cue" aria-hidden="true">
      <span className="kp-acc-cue-label">{isOpen ? 'Свернуть' : 'Раскрыть'}</span>
      <span className="kp-chevron-box">
        <ChevronIcon />
      </span>
    </span>
  )
}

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

function pluralizeFlows(count: number): string {
  return count === 1 ? 'поток' : 'потока'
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
  const [presetId, setPresetId] = useState<PresetId>('all')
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
  const [activeNavId, setActiveNavId] = useState<string>('approach')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyTimerRef = useRef<number | null>(null)

  const repeatCount = flowCount - 1

  const activePreset = useMemo(
    () =>
      AI_PM_KP_DATA.modulePresets.find((p) => p.id === presetId) ??
      AI_PM_KP_DATA.modulePresets[0],
    [presetId]
  )

  const focusModuleIds = useMemo(() => new Set(activePreset.moduleIds), [activePreset])

  const focusModulesList = useMemo(
    () => AI_PM_KP_DATA.curriculumModules.filter((m) => focusModuleIds.has(m.id)),
    [focusModuleIds]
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

  const anyModuleExpanded = useMemo(
    () => AI_PM_KP_DATA.curriculumModules.some((m) => expandedModules[m.id]),
    [expandedModules]
  )

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    let frameId: number | null = null

    const updateActiveSection = () => {
      frameId = null
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveNavId('author')
        return
      }

      const sections = Array.from(document.querySelectorAll<HTMLElement>('.kp-track-section'))
      if (sections.length === 0) return

      const headerOffset = 140
      let currentId = sections[0].id
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= headerOffset) {
          currentId = sec.id
        }
      }
      setActiveNavId(currentId)
    }

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection)
      }
    }

    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  function toggleAllModules(expand: boolean) {
    setExpandedModules(
      buildInitialBooleanMap(
        AI_PM_KP_DATA.curriculumModules.map((m) => m.id),
        expand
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
            `Экономия на повторах: ${formatRub(pricing.repeatSavings)}`,
          ]
        : []),
      `Итого: ${formatRub(pricing.total)} (${pricing.totalSessions} ${pluralizeSessions(pricing.totalSessions)} / ${pricing.totalHours} ч, в среднем ${formatRub(pricing.avgPerSession)} за встречу)`,
      `${AI_PM_KP_DATA.groupCapNote.title}. ${AI_PM_KP_DATA.groupCapNote.detail.replace(/`/g, '')}`,
      `Adaptigen Learning: ${pricing.pkg.adaptigenNote}`,
      '',
      `Ориентир по модулям (${activePreset.label}):`,
      ...focusModulesList.map((m) => `- ${m.code}: ${m.title.replace(/`/g, '')}`),
      '',
      'Типовая сборка пакета (набор модулей и живых форматов настраивается внутри оплаченного блока):',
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
    <div className="kp-page">
      <header className="kp-topbar">
        <div className="kp-topbar-inner">
          <a href="#overview" className="kp-brand">
            <span className="kp-brand-title">КП · Агентные технологии</span>
            <span className="kp-brand-sub">Продуктовые и AI-команды</span>
          </a>

          <nav className="kp-topnav" aria-label="Разделы предложения">
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={activeNavId === sec.id ? 'location' : undefined}
                className={`kp-topnav-link ${activeNavId === sec.id ? 'is-active' : ''}`}
                onClick={() => setActiveNavId(sec.id)}
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <a
            href="https://t.me/deksden"
            target="_blank"
            rel="noopener noreferrer"
            className="kp-btn kp-btn-primary kp-btn-sm kp-topbar-cta"
          >
            Обсудить · @deksden
          </a>
        </div>
      </header>

      <main className="kp-main">
        {/* Block 1: Hero & Outcomes */}
        <section id="overview" className="kp-hero">
          <div className="kp-hero-top">
            <span className="kp-eyebrow">{AI_PM_KP_DATA.meta.eyebrow}</span>
            <span className="kp-launch-pill">{AI_PM_KP_DATA.meta.launchWindow}</span>
          </div>

          <h1>{AI_PM_KP_DATA.meta.title}</h1>
          <p className="kp-hero-lead">{AI_PM_KP_DATA.meta.subtitle}</p>

          <div className="kp-outcomes-grid">
            {AI_PM_KP_DATA.heroOutcomes.map((item) => (
              <div key={item.title} className="kp-outcome-item">
                <h2>{item.title}</h2>
                <p>{renderInlineCode(item.detail)}</p>
              </div>
            ))}
          </div>

          <div className="kp-hero-actions">
            <a href="#modules" className="kp-btn kp-btn-primary">
              Посмотреть программу
            </a>
            <a href="#packages" className="kp-btn">
              Пакеты и бюджет
            </a>
          </div>
        </section>

        {/* Block 2: Dark Contrast Tool Frame (3 Pillars, no accordions) */}
        <section id="approach" className="kp-section kp-track-section kp-dark-band">
          <div className="kp-dark-head">
            <div className="kp-dark-kicker">{AI_PM_KP_DATA.approachIntro.kicker}</div>
            <h2>{AI_PM_KP_DATA.approachIntro.title}</h2>
            <p className="kp-dark-lead">{AI_PM_KP_DATA.approachIntro.lead}</p>
          </div>

          <div className="kp-pillars-grid">
            {AI_PM_KP_DATA.toolPillars.map((pillar) => (
              <div key={pillar.id} className="kp-pillar-col">
                <div className="kp-pillar-num kp-mono">{pillar.num}</div>
                <h3>{pillar.title}</h3>
                <p className="kp-pillar-summary">{pillar.summary}</p>
                <ul className="kp-pillar-list">
                  {pillar.points.map((pt) => (
                    <li key={pt}>{renderInlineCode(pt)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Block 3: Curriculum Map (8 Modules, unified clickable accordion rows) */}
        <section id="modules" className="kp-section kp-track-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Программа · 8 модулей</div>
              <h2>Карта знаний и навыков</h2>
              <p className="kp-section-desc">
                Восемь модулей от упряжек и моделей до автотестов и контура <code className="kp-inline-code">152-ФЗ</code>.
              </p>
            </div>
          </div>

          <div className="kp-presets-bar">
            <div className="kp-presets-left">
              <div className="kp-preset-buttons" role="group" aria-label="Ориентиры по аудитории">
                {AI_PM_KP_DATA.modulePresets.map((preset) => {
                  const active = presetId === preset.id
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={active}
                      className={`kp-preset-btn ${active ? 'is-active' : ''}`}
                      onClick={() => setPresetId(preset.id)}
                    >
                      {preset.label}
                    </button>
                  )
                })}
              </div>
              <p className="kp-preset-note">{renderInlineCode(activePreset.description)}</p>
            </div>

            <div className="kp-toolbar-actions">
              <button
                type="button"
                className="kp-btn kp-btn-sm"
                onClick={() => toggleAllModules(!anyModuleExpanded)}
              >
                {anyModuleExpanded ? 'Свернуть все' : 'Раскрыть все'}
              </button>
            </div>
          </div>

          <div className="kp-acc-list">
            {AI_PM_KP_DATA.curriculumModules.map((mod) => {
              const isOpen = Boolean(expandedModules[mod.id])
              const inFocus = focusModuleIds.has(mod.id)
              const panelId = `mod-panel-${mod.id}`

              return (
                <article
                  key={mod.id}
                  className={`kp-acc-item ${!inFocus ? 'is-dimmed' : ''} ${
                    isOpen ? 'is-open' : ''
                  }`}
                >
                  <h3 className="kp-acc-heading">
                    <button
                      type="button"
                      className="kp-acc-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      title={isOpen ? 'Свернуть детали модуля' : 'Раскрыть детали модуля'}
                      onClick={() =>
                        setExpandedModules((prev) => ({
                          ...prev,
                          [mod.id]: !prev[mod.id],
                        }))
                      }
                    >
                      <span className="kp-acc-main">
                        <span className="kp-acc-meta">
                          <span className="kp-module-code kp-mono">{mod.code}</span>
                          <span className="kp-module-tag">{mod.audienceTag}</span>
                          {presetId !== 'all' && inFocus && (
                            <span className="kp-focus-badge">В фокусе</span>
                          )}
                        </span>
                        <span className="kp-acc-title">{renderInlineCode(mod.title)}</span>
                        <span className="kp-acc-subtitle">{renderInlineCode(mod.oneLiner)}</span>
                      </span>

                      <AccordionCue isOpen={isOpen} />
                    </button>
                  </h3>

                  <div id={panelId} hidden={!isOpen} className="kp-acc-body">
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

        {/* Block 4: Delivery Route + Workshop Case + Adaptigen & InfoSec */}
        <section id="format" className="kp-section kp-track-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Маршрут участника и практика</div>
              <h2>Как проходит обучение</h2>
              <p className="kp-section-desc">
                Теорию выносим в короткие видео до встреч, между ними группа проходит{' '}
                <code className="kp-inline-code">Adaptigen</code>, а живой эфир тратим на демо и
                сборку кейса.
              </p>
            </div>
          </div>

          <div className="kp-route-grid">
            {AI_PM_KP_DATA.deliveryFormats.map((fmt) => (
              <div key={fmt.id} className="kp-route-step">
                <div className="kp-route-top">
                  <span className="kp-route-badge">{fmt.step}</span>
                  <span className="kp-route-timing">{fmt.timing}</span>
                </div>
                <h3>{renderInlineCode(fmt.title)}</h3>
                <p>{renderInlineCode(fmt.summary)}</p>
              </div>
            ))}
          </div>

          <div className="kp-subblock">
            <div className="kp-subblock-head">
              <h3>Пример сквозного кейса для воркшопа</h3>
              <p>{AI_PM_KP_DATA.workshopNote}</p>
            </div>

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
              const detailsPanelId = `workshop-details-${id}`

              return (
                <div
                  key={id}
                  id={`domain-panel-${id}`}
                  role="tabpanel"
                  aria-labelledby={`domain-tab-${id}`}
                  hidden={!selected}
                  className="kp-domain-card"
                >
                  <div className="kp-domain-header">
                    <h4>{domain.productName}</h4>
                    <p>
                      <strong>Данные стенда: </strong>
                      {renderInlineCode(domain.inputs)}
                    </p>
                  </div>

                  <div className="kp-acts-grid">
                    <div className="kp-act-col">
                      <div className="kp-act-label">Акт А · Рабочее место PM</div>
                      <p className="kp-act-summary">{renderInlineCode(domain.actASummary)}</p>
                    </div>
                    <div className="kp-act-col">
                      <div className="kp-act-label">Акт Б · Встроенный ассистент и приёмка</div>
                      <p className="kp-act-summary">{renderInlineCode(domain.actBSummary)}</p>
                    </div>
                  </div>

                  <div className={`kp-inline-acc ${workshopDetailsOpen ? 'is-open' : ''}`}>
                    <h4 className="kp-acc-heading">
                      <button
                        type="button"
                        className="kp-acc-trigger kp-acc-trigger-compact"
                        aria-expanded={workshopDetailsOpen}
                        aria-controls={detailsPanelId}
                        title={
                          workshopDetailsOpen
                            ? 'Свернуть сценарий кейса'
                            : 'Раскрыть сценарий, треки и «злые» тесты'
                        }
                        onClick={() => setWorkshopDetailsOpen((prev) => !prev)}
                      >
                        <span className="kp-acc-title-sm">
                          Пошаговый сценарий, два трека и «злые» тесты{' '}
                          <code className="kp-inline-code">Golden Dataset</code>
                        </span>
                        <AccordionCue isOpen={workshopDetailsOpen} />
                      </button>
                    </h4>

                    <div
                      id={detailsPanelId}
                      hidden={!workshopDetailsOpen}
                      className="kp-inline-acc-body"
                    >
                      <div className="kp-acts-detail-grid">
                        <div className="kp-act-detail-col">
                          <div className="kp-detail-caption">Шаги Акта А</div>
                          <ul className="kp-bullet-list">
                            {domain.actASteps.map((s) => (
                              <li key={s}>{renderInlineCode(s)}</li>
                            ))}
                          </ul>
                          <div className="kp-act-output">{renderInlineCode(domain.actAOutput)}</div>
                        </div>

                        <div className="kp-act-detail-col">
                          <div className="kp-detail-caption">Два трека в Акте Б</div>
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
                          <div className="kp-evil-title">Примеры «злых» тестов</div>
                          <ul className="kp-bullet-list">
                            {domain.evilCases.map((c) => (
                              <li key={c}>{renderInlineCode(c)}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="kp-acc-list kp-adaptigen-list">
            <div className={`kp-acc-item ${adaptigenPilotOpen ? 'is-open' : ''}`}>
              <h3 className="kp-acc-heading">
                <button
                  type="button"
                  className="kp-acc-trigger"
                  aria-expanded={adaptigenPilotOpen}
                  aria-controls="adaptigen-pilot-panel"
                  title={
                    adaptigenPilotOpen
                      ? 'Свернуть описание пилота Adaptigen'
                      : 'Раскрыть описание пилота Adaptigen'
                  }
                  onClick={() => setAdaptigenPilotOpen((prev) => !prev)}
                >
                  <span className="kp-acc-main">
                    <span className="kp-acc-title">
                      Пилот тренажёра Adaptigen Learning на 1-й группе
                    </span>
                    <span className="kp-acc-subtitle">
                      {renderInlineCode(AI_PM_KP_DATA.adaptigenPilot.preview)}
                    </span>
                  </span>
                  <AccordionCue isOpen={adaptigenPilotOpen} />
                </button>
              </h3>

              <div
                id="adaptigen-pilot-panel"
                hidden={!adaptigenPilotOpen}
                className="kp-acc-body"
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
                    <h4>Что замеряем по итогам 1-й группы</h4>
                    <ul className="kp-bullet-list">
                      {AI_PM_KP_DATA.adaptigenPilot.measuredOutcomes.map((item) => (
                        <li key={item}>{renderInlineCode(item)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className={`kp-acc-item ${adaptigenSecOpen ? 'is-open' : ''}`}>
              <h3 className="kp-acc-heading">
                <button
                  type="button"
                  className="kp-acc-trigger"
                  aria-expanded={adaptigenSecOpen}
                  aria-controls="adaptigen-sec-panel"
                  title={
                    adaptigenSecOpen
                      ? 'Свернуть условия ИБ'
                      : 'Раскрыть условия информационной безопасности'
                  }
                  onClick={() => setAdaptigenSecOpen((prev) => !prev)}
                >
                  <span className="kp-acc-main">
                    <span className="kp-acc-title">
                      Условия информационной безопасности для пилота
                    </span>
                    <span className="kp-acc-subtitle">
                      {renderInlineCode(AI_PM_KP_DATA.adaptigenPilot.secPreview)}
                    </span>
                  </span>
                  <AccordionCue isOpen={adaptigenSecOpen} />
                </button>
              </h3>

              <div
                id="adaptigen-sec-panel"
                hidden={!adaptigenSecOpen}
                className="kp-acc-body"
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

        {/* Block 5: Packages, Group Cap & Flow Calculator */}
        <section id="packages" className="kp-section kp-track-section">
          <div className="kp-section-head">
            <div>
              <div className="kp-section-kicker">Коммерческие условия</div>
              <h2>Пакеты участия и повторные потоки</h2>
              <p className="kp-section-desc">
                Пакет — это предоплаченный блок работы: объём живых встреч и сопровождения.
                Повторные потоки по собранной программе дешевле на{' '}
                <span className="kp-mono">{AI_PM_KP_DATA.repeatDiscountPct}%</span>.
              </p>
            </div>
          </div>

          <div className="kp-group-cap">
            <div className="kp-cap-col">
              <strong>Гибкость внутри оплаченного блока</strong>
              <span>
                Свободно меняем набор тем (<code className="kp-inline-code">М1–М8</code>) и баланс
                живых форматов (лекция, демо, <code className="kp-inline-code">AMA</code>,
                воркшоп) под уровень группы без пересчёта бюджета. Видеомодули и пилот{' '}
                <code className="kp-inline-code">Adaptigen</code> открываются со 2-го пакета.
              </span>
            </div>
            <div className="kp-cap-col">
              <strong>{AI_PM_KP_DATA.groupCapNote.title}</strong>
              <span>{renderInlineCode(AI_PM_KP_DATA.groupCapNote.detail)}</span>
            </div>
          </div>

          <div className="kp-flow-bar">
            <div className="kp-flow-label">
              <strong>Планируемое число потоков</strong>
              <span>
                Повторные группы по собранной программе дешевле на{' '}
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
                  className={`kp-pkg-card ${isSelected ? 'is-selected' : ''} ${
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

                  <div className="kp-pkg-list-label">Типовая сборка (гибко внутри блока)</div>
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

          <div className="kp-calc-panel">
            <div className="kp-calc-grid" aria-live="polite">
              <div className="kp-calc-item">
                <span>Выбранный пакет</span>
                <strong>{pricing.pkg.name}</strong>
              </div>
              <div className="kp-calc-item">
                <span>Объём ({flowCount} {pluralizeFlows(flowCount)})</span>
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
                    : 'Ставка за встречу'}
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
                  Скопировать расчёт и условия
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

        {/* Block 6: Author & Next Steps */}
        <section id="author" className="kp-section kp-track-section">
          <div className="kp-author-grid">
            <div className="kp-author-bio">
              <div className="kp-section-kicker">Кто ведёт</div>
              <h2>{renderInlineCode(AI_PM_KP_DATA.authorSection.name)}</h2>
              <div className="kp-author-role">{AI_PM_KP_DATA.authorSection.role}</div>
              <p className="kp-author-summary">{AI_PM_KP_DATA.authorSection.summary}</p>

              <ul className="kp-author-facts">
                {AI_PM_KP_DATA.authorSection.facts.map((fact) => (
                  <li key={fact.label}>
                    <strong>{renderInlineCode(fact.label)}.</strong> {renderInlineCode(fact.detail)}
                  </li>
                ))}
              </ul>

              <div className="kp-author-links">
                <a
                  href="https://t.me/deksden"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kp-btn kp-btn-primary kp-btn-sm"
                >
                  Написать в Telegram (@deksden)
                </a>
                <a
                  href={AI_PM_KP_DATA.authorSection.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kp-btn kp-btn-sm"
                >
                  Канал {AI_PM_KP_DATA.authorSection.channelHandle}
                </a>
              </div>
            </div>

            <div className="kp-next-steps">
              <div className="kp-section-kicker">Следующий шаг</div>
              <h3>Как запускаем пилот</h3>
              <ol className="kp-steps-list">
                {AI_PM_KP_DATA.authorSection.nextSteps.map((step) => (
                  <li key={step.num} className="kp-step-row">
                    <span className="kp-step-num kp-mono">{step.num}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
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
