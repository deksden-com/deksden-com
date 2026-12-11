'use client'

import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import {
  AI_PM_COURSE_DATA,
  type CourseModule,
  type CourseTopic,
  type CoverageScope,
  type FormatId,
  type TopicTier,
  type TopicType,
  type TrackId,
} from '../_lib/data'

const NAV_SECTIONS = [
  { id: 'overview', label: 'Обзор и аудитория' },
  { id: 'budget', label: 'Объём и бюджет часов' },
  { id: 'methodology', label: 'Подход к изложению' },
  { id: 'curriculum', label: 'Модули и темы' },
  { id: 'coverage', label: 'Охват базы знаний' },
  { id: 'artifacts', label: 'Артефакты и вопросы' },
]

const COVERAGE_FILTERS: { scope: CoverageScope | 'all'; label: string }[] = [
  { scope: 'all', label: 'Все разделы' },
  { scope: 'core', label: 'Ядро (8 ч)' },
  { scope: 'extended', label: 'Опция (12 ч)' },
  { scope: 'handout', label: 'Раздатка' },
  { scope: 'excluded', label: 'Вне курса' },
]

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code key={idx} className="aipm-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={idx}>{part}</Fragment>
  })
}

function buildInitialTopics(presetId: FormatId): Record<string, boolean> {
  const preset = AI_PM_COURSE_DATA.formats[presetId]
  const next: Record<string, boolean> = {}
  for (const mod of AI_PM_COURSE_DATA.modules) {
    const active = preset.activeModuleIds.includes(mod.id)
    for (const topic of mod.topics) {
      if (!active) {
        next[topic.id] = false
      } else if (presetId === 'compact') {
        next[topic.id] = topic.minutesCompact > 0
      } else {
        next[topic.id] = true
      }
    }
  }
  return next
}

function buildInitialExpanded(presetId: FormatId): Record<string, boolean> {
  const preset = AI_PM_COURSE_DATA.formats[presetId]
  const next: Record<string, boolean> = {}
  for (const mod of AI_PM_COURSE_DATA.modules) {
    const active = preset.activeModuleIds.includes(mod.id)
    next[mod.id] = active && (presetId === 'compact' || mod.id === 'm1' || mod.id === 'm2')
  }
  return next
}

function getTopicMinutes(topic: CourseTopic, presetId: FormatId): number {
  if (presetId === 'compact') {
    return topic.minutesCompact > 0 ? topic.minutesCompact : topic.minutesStandard
  }
  return topic.minutesStandard
}

function formatHours(mins: number): string {
  const hrs = (mins / 60).toFixed(1).replace('.0', '').replace('.', ',')
  return `${hrs} ч (${mins} мин)`
}

function typeLabel(type: TopicType): string {
  if (type === 'demo') return 'Живое демо'
  if (type === 'practice') return 'Практика'
  return 'Теория'
}

function tierLabel(tier: TopicTier): string {
  if (tier === 'deep') return 'Углублённо'
  if (tier === 'optional') return 'Опция 12 ч'
  return 'База'
}

function getSessionDisplay(mod: CourseModule, presetId: FormatId): string {
  if (presetId === 'compact' && mod.sessionCompact) {
    return mod.sessionCompact
  }
  return mod.sessionLabel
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

export function CourseBlueprint() {
  const [presetId, setPresetId] = useState<FormatId>('standard')
  const [isCustom, setIsCustom] = useState(false)
  const [track, setTrack] = useState<TrackId>('architect')
  const [coverageScope, setCoverageScope] = useState<CoverageScope | 'all'>('all')
  const [selectedTopics, setSelectedTopics] = useState<Record<string, boolean>>(() =>
    buildInitialTopics('standard')
  )
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() =>
    buildInitialExpanded('standard')
  )
  const [activeNavId, setActiveNavId] = useState<string>('overview')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyTimerRef = useRef<number | null>(null)

  const stats = useMemo(() => {
    let totalMinutes = 0
    const byType: Record<TopicType, number> = { theory: 0, demo: 0, practice: 0 }
    let activeModules = 0
    let activeTopics = 0

    for (const mod of AI_PM_COURSE_DATA.modules) {
      let modMinutes = 0
      for (const topic of mod.topics) {
        if (selectedTopics[topic.id]) {
          const mins = getTopicMinutes(topic, presetId)
          modMinutes += mins
          totalMinutes += mins
          byType[topic.type] += mins
          activeTopics += 1
        }
      }
      if (modMinutes > 0) activeModules += 1
    }

    return { totalMinutes, byType, activeModules, activeTopics }
  }, [presetId, selectedTopics])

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

    const sections = document.querySelectorAll('#overview, .aipm-section')
    sections.forEach((sec) => observer.observe(sec))

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveNavId('artifacts')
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

  function handlePresetChange(nextId: FormatId) {
    setPresetId(nextId)
    setIsCustom(false)
    setSelectedTopics(buildInitialTopics(nextId))
    setExpandedModules(buildInitialExpanded(nextId))
  }

  function handleTopicToggle(topicId: string) {
    setSelectedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }))
    setIsCustom(true)
  }

  function handleModuleToggle(modId: string) {
    setExpandedModules((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }))
  }

  function handleExpandAll(expand: boolean) {
    const next: Record<string, boolean> = {}
    for (const mod of AI_PM_COURSE_DATA.modules) {
      next[mod.id] = expand
    }
    setExpandedModules(next)
  }

  async function handleCopyPlan() {
    const preset = AI_PM_COURSE_DATA.formats[presetId]
    const lines = [
      `# Программа курса: ${AI_PM_COURSE_DATA.meta.title}`,
      '',
      `- Выбранный профиль: ${preset.label} — ${formatHours(stats.totalMinutes)}`,
      `- Распределение времени: Теория ${stats.byType.theory} мин, Демо ${stats.byType.demo} мин, Практика ${stats.byType.practice} мин`,
      `- Активных модулей: ${stats.activeModules}, тем: ${stats.activeTopics}`,
      '',
    ]

    for (const mod of AI_PM_COURSE_DATA.modules) {
      const active = mod.topics.filter((t) => selectedTopics[t.id])
      if (!active.length) continue
      const modMins = active.reduce((acc, t) => acc + getTopicMinutes(t, presetId), 0)
      lines.push(`## ${mod.num} — ${mod.title.replace(/`/g, '')} (${modMins} мин)`)
      for (const topic of active) {
        lines.push(`- ${topic.title.replace(/`/g, '')} (${getTopicMinutes(topic, presetId)} мин)`)
      }
      lines.push('')
    }

    const ok = await copyTextWithFallback(lines.join('\n'))
    setCopyStatus(ok ? 'copied' : 'error')
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      copyTimerRef.current = null
    }, 2000)
  }

  const preset = AI_PM_COURSE_DATA.formats[presetId]
  const totalForBar = stats.totalMinutes || 1
  const trackLabel =
    track === 'architect' ? 'Задание для трека PM-Архитектор' : 'Задание для трека PM-Практик'

  const filteredCoverage = AI_PM_COURSE_DATA.coverageMatrix.filter(
    (row) => coverageScope === 'all' || row.scope === coverageScope
  )

  return (
    <div className="aipm-shell">
      <aside className="aipm-rail" aria-label="Навигация по программе">
        <div className="aipm-rail-brand">
          <div className="aipm-rail-title">Программа AI PM</div>
          <div className="aipm-rail-sub">Демонстрационный макет</div>
        </div>

        <nav className="aipm-rail-nav">
          {NAV_SECTIONS.map((sec) => {
            const active = activeNavId === sec.id
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`aipm-rail-link${active ? ' is-active' : ''}`}
                aria-current={active ? 'location' : undefined}
              >
                {sec.label}
              </a>
            )
          })}
        </nav>

        <div className="aipm-rail-summary" aria-live="polite">
          <div className="aipm-rail-summary-row">
            <span>Выбранный объём</span>
            <strong className="aipm-mono">{stats.totalMinutes} мин</strong>
          </div>
          <div className="aipm-rail-summary-row">
            <span>Активные модули</span>
            <strong className="aipm-mono">
              {stats.activeModules} из {AI_PM_COURSE_DATA.modules.length}
            </strong>
          </div>
          <div className="aipm-rail-summary-row">
            <span>Выбрано тем</span>
            <strong className="aipm-mono">{stats.activeTopics}</strong>
          </div>
          <a
            href="https://t.me/deksden"
            target="_blank"
            rel="noopener noreferrer"
            className="aipm-rail-contact"
          >
            @deksden
          </a>
        </div>
      </aside>

      <main className="aipm-workbench">
        <section className="aipm-hero" id="overview" aria-labelledby="aipm-hero-title">
          <header>
            <p className="aipm-hero-note">{AI_PM_COURSE_DATA.meta.updatedLabel}</p>
            <h1 id="aipm-hero-title">{AI_PM_COURSE_DATA.meta.title}</h1>
            <p className="aipm-hero-lead">{AI_PM_COURSE_DATA.meta.subtitle}</p>

            <div className="aipm-hero-facts">
              <div className="aipm-fact-item">
                <span className="aipm-fact-label">Формат проведения</span>
                <span className="aipm-fact-value">{AI_PM_COURSE_DATA.meta.formatSummary}</span>
              </div>
              <div className="aipm-fact-item">
                <span className="aipm-fact-label">Фокус аудитории</span>
                <span className="aipm-fact-value">
                  Продакт-менеджеры между бизнесом, ИБ и ML-разработкой
                </span>
              </div>
            </div>
          </header>

          <div className="aipm-panel aipm-survey-panel" role="region" aria-labelledby="aipm-survey-heading">
            <div className="aipm-survey-head">
              <h2 id="aipm-survey-heading">{AI_PM_COURSE_DATA.audienceSurvey.heading}</h2>
              <span className="aipm-mono aipm-survey-highlight">62,5% уже собирали агентов</span>
            </div>
            <p className="aipm-panel-desc">{renderInlineCode(AI_PM_COURSE_DATA.audienceSurvey.note)}</p>
            <div className="aipm-survey-bars">
              {AI_PM_COURSE_DATA.audienceSurvey.segments.map((seg) => (
                <div key={seg.label} className="aipm-survey-row">
                  <div className="aipm-survey-row-meta">
                    <span>{seg.label}</span>
                    <span className="aipm-mono aipm-survey-row-share">
                      {String(seg.share).replace('.', ',')}%
                    </span>
                  </div>
                  <div className="aipm-survey-track">
                    <div
                      className={`aipm-survey-fill aipm-tone-${seg.tone}`}
                      style={{ width: `${seg.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="aipm-section" id="budget" aria-labelledby="aipm-budget-heading">
          <div className="aipm-section-head">
            <div>
              <h2 id="aipm-budget-heading">Оценка объёма и конструктор длительности</h2>
              <p className="aipm-section-desc">
                Переключайте формат программы и вручную уточняйте состав тем ниже, чтобы сразу видеть
                реальную нагрузку на каждую 2-часовую встречу.
              </p>
            </div>
          </div>

          <div className="aipm-preset-bar" role="group" aria-label="Варианты объёма курса">
            {(['compact', 'standard', 'extended'] as FormatId[]).map((fmtId) => {
              const fmt = AI_PM_COURSE_DATA.formats[fmtId]
              const active = presetId === fmtId
              return (
                <button
                  key={fmtId}
                  type="button"
                  className={`aipm-preset-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => handlePresetChange(fmtId)}
                >
                  <span className="aipm-preset-title">{fmt.label}</span>
                  <span className="aipm-preset-sessions">{fmt.sessions}</span>
                </button>
              )
            })}
          </div>

          <div className="aipm-panel aipm-budget-panel">
            <p className="aipm-budget-desc">{preset.description}</p>

            <div className="aipm-budget-metrics">
              <div>
                <span className="aipm-metric-label">Итоговый объём</span>
                <span className="aipm-metric-value aipm-mono">{formatHours(stats.totalMinutes)}</span>
              </div>
              <div>
                <span className="aipm-metric-label">Сетка встреч</span>
                <span className="aipm-metric-value">
                  {!isCustom && stats.totalMinutes === preset.targetMinutes
                    ? preset.sessions
                    : `${stats.activeModules} акт. модулей (настроено вручную)`}
                </span>
              </div>
              <div>
                <span className="aipm-metric-label">Теория</span>
                <span className="aipm-metric-value aipm-mono">{stats.byType.theory} мин</span>
              </div>
              <div>
                <span className="aipm-metric-label">Живое демо</span>
                <span className="aipm-metric-value aipm-mono">{stats.byType.demo} мин</span>
              </div>
              <div>
                <span className="aipm-metric-label">Практика и разбор</span>
                <span className="aipm-metric-value aipm-mono">{stats.byType.practice} мин</span>
              </div>
            </div>

            <div
              className="aipm-mix-bar-wrap"
              role="group"
              aria-label="Распределение времени по типам активности"
            >
              <div className="aipm-mix-bar">
                <div
                  className="aipm-mix-seg aipm-mix-theory"
                  style={{ width: `${((stats.byType.theory / totalForBar) * 100).toFixed(1)}%` }}
                />
                <div
                  className="aipm-mix-seg aipm-mix-demo"
                  style={{ width: `${((stats.byType.demo / totalForBar) * 100).toFixed(1)}%` }}
                />
                <div
                  className="aipm-mix-seg aipm-mix-practice"
                  style={{ width: `${((stats.byType.practice / totalForBar) * 100).toFixed(1)}%` }}
                />
              </div>
              <div className="aipm-mix-legend">
                <span className="aipm-legend-item">
                  <i className="aipm-dot aipm-dot-theory" aria-hidden="true" />
                  Теория и схемы
                </span>
                <span className="aipm-legend-item">
                  <i className="aipm-dot aipm-dot-demo" aria-hidden="true" />
                  Живой показ на экране
                </span>
                <span className="aipm-legend-item">
                  <i className="aipm-dot aipm-dot-practice" aria-hidden="true" />
                  Практикум и разбор кейсов
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="aipm-section" id="methodology" aria-labelledby="aipm-method-heading">
          <div className="aipm-section-head">
            <div>
              <h2 id="aipm-method-heading">Подход к изложению</h2>
              <p className="aipm-section-desc">{AI_PM_COURSE_DATA.methodology.intro}</p>
            </div>
          </div>

          <div className="aipm-cycle-grid">
            {AI_PM_COURSE_DATA.methodology.cycle.map((item) => (
              <div key={item.step} className="aipm-cycle-card">
                <div className="aipm-cycle-step">{item.step}</div>
                <p className="aipm-cycle-detail">{renderInlineCode(item.detail)}</p>
              </div>
            ))}
          </div>

          <div className="aipm-rules-list">
            {AI_PM_COURSE_DATA.methodology.heterogeneityRules.map((rule) => (
              <div key={rule.title} className="aipm-rule-box">
                <h3>{rule.title}</h3>
                <p>{renderInlineCode(rule.text)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="aipm-section" id="curriculum" aria-labelledby="aipm-curriculum-heading">
          <div className="aipm-section-head aipm-curriculum-head">
            <div>
              <h2 id="aipm-curriculum-heading">Модули и тематический план</h2>
              <p className="aipm-section-desc">
                Отмечайте или снимайте галочки у тем — бюджет часов и состав встречи пересчитаются
                автоматически. Внутри каждого модуля видно адаптацию практики под два уровня подготовки.
              </p>
            </div>
            <div className="aipm-curriculum-actions">
              <div className="aipm-track-switch" role="group" aria-label="Выбор трека практического задания">
                <button
                  type="button"
                  className={`aipm-track-btn${track === 'architect' ? ' is-active' : ''}`}
                  aria-pressed={track === 'architect'}
                  onClick={() => setTrack('architect')}
                >
                  Трек PM-Архитектор
                </button>
                <button
                  type="button"
                  className={`aipm-track-btn${track === 'practitioner' ? ' is-active' : ''}`}
                  aria-pressed={track === 'practitioner'}
                  onClick={() => setTrack('practitioner')}
                >
                  Трек PM-Практик
                </button>
              </div>

              <div className="aipm-expand-actions">
                <button
                  type="button"
                  className="aipm-btn-ghost"
                  onClick={() => handleExpandAll(true)}
                >
                  Раскрыть все
                </button>
                <button
                  type="button"
                  className="aipm-btn-ghost"
                  onClick={() => handleExpandAll(false)}
                >
                  Свернуть все
                </button>
                <button
                  type="button"
                  className="aipm-btn-primary"
                  onClick={handleCopyPlan}
                >
                  {copyStatus === 'copied'
                    ? 'Скопировано в буфер'
                    : copyStatus === 'error'
                      ? 'Не удалось скопировать'
                      : 'Скопировать состав программы'}
                </button>
              </div>
            </div>
          </div>

          <div className="aipm-modules-list">
            {AI_PM_COURSE_DATA.modules.map((mod) => {
              const modMinutes = mod.topics.reduce(
                (acc, t) => acc + (selectedTopics[t.id] ? getTopicMinutes(t, presetId) : 0),
                0
              )
              const isExpanded = Boolean(expandedModules[mod.id])
              const isOptional = !mod.formats.includes('standard')
              const isInactive = modMinutes === 0
              const isOverload = modMinutes > 120
              const bodyId = `aipm-module-body-${mod.id}`

              return (
                <article
                  key={mod.id}
                  className={`aipm-module-card${isOptional ? ' is-optional' : ''}${isInactive ? ' is-inactive' : ''}`}
                >
                  <div className="aipm-module-header">
                    <button
                      type="button"
                      className="aipm-module-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={bodyId}
                      onClick={() => handleModuleToggle(mod.id)}
                    >
                      <span className="aipm-module-left">
                        <span className="aipm-module-meta">
                          <span className="aipm-module-num">{mod.num}</span>
                          <span className="aipm-module-session">{getSessionDisplay(mod, presetId)}</span>
                        </span>
                        <span className="aipm-module-title">{renderInlineCode(mod.title)}</span>
                      </span>
                      <span className="aipm-module-right">
                        <span className={`aipm-module-minutes aipm-mono${isOverload ? ' is-overload' : ''}`}>
                          {modMinutes} мин
                        </span>
                        <span className="aipm-module-chevron">
                          {isExpanded ? 'Свернуть' : 'Раскрыть'}
                        </span>
                      </span>
                    </button>
                  </div>

                  <div className="aipm-module-body" id={bodyId} hidden={!isExpanded}>
                    <div className="aipm-module-brief">
                      <div className="aipm-brief-box">
                        <span className="aipm-brief-label">Цель модуля</span>
                        <p>{renderInlineCode(mod.goal)}</p>
                      </div>
                      <div className="aipm-brief-box">
                        <span className="aipm-brief-label">Живое демо на экране</span>
                        <p>{renderInlineCode(mod.liveDemo)}</p>
                      </div>
                      <div className="aipm-brief-box">
                        <span className="aipm-brief-label">Итоговый артефакт модуля</span>
                        <p>{renderInlineCode(mod.deliverable)}</p>
                      </div>
                      <div className="aipm-brief-box is-track">
                        <span className="aipm-brief-label">{trackLabel}</span>
                        <p>{renderInlineCode(mod.tracks[track])}</p>
                      </div>
                    </div>

                    <div className="aipm-topics-list">
                      {mod.topics.map((topic) => {
                        const checked = Boolean(selectedTopics[topic.id])
                        const mins = getTopicMinutes(topic, presetId)
                        return (
                          <div
                            key={topic.id}
                            className={`aipm-topic-row${checked ? '' : ' is-unchecked'}`}
                          >
                            <input
                              type="checkbox"
                              className="aipm-topic-checkbox"
                              id={`aipm-chk-${topic.id}`}
                              checked={checked}
                              onChange={() => handleTopicToggle(topic.id)}
                            />
                            <div>
                              <div className="aipm-topic-head">
                                <label className="aipm-topic-title" htmlFor={`aipm-chk-${topic.id}`}>
                                  {renderInlineCode(topic.title)}
                                </label>
                              </div>
                              <p className="aipm-topic-summary">{renderInlineCode(topic.summary)}</p>
                              <div className="aipm-topic-tags">
                                <span className={`aipm-badge-type type-${topic.type}`}>
                                  {typeLabel(topic.type)}
                                </span>
                                <span className="aipm-badge-tier">{tierLabel(topic.tier)}</span>
                                <span className="aipm-badge-ku aipm-mono">
                                  {topic.kuRefs.join(', ')}
                                </span>
                              </div>
                            </div>
                            <span className="aipm-topic-mins aipm-mono">{mins} мин</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="aipm-section" id="coverage" aria-labelledby="aipm-coverage-heading">
          <div className="aipm-section-head aipm-coverage-head">
            <div>
              <h2 id="aipm-coverage-heading">Оценка охвата базы знаний</h2>
              <p className="aipm-section-desc">
                Что именно из накопленной базы заходит в основной курс, что выносится в расширение,
                а что отдаётся справочником или остаётся за скобками.
              </p>
            </div>
            <div className="aipm-filter-bar" role="group" aria-label="Фильтр охвата базы">
              {COVERAGE_FILTERS.map((f) => {
                const active = coverageScope === f.scope
                return (
                  <button
                    key={f.scope}
                    type="button"
                    className={`aipm-filter-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setCoverageScope(f.scope)}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="aipm-table-wrap aipm-panel">
            <table className="aipm-coverage-table">
              <thead>
                <tr>
                  <th>Контур</th>
                  <th>Тематический блок</th>
                  <th>Что входит</th>
                  <th>Зачем такое решение</th>
                </tr>
              </thead>
              <tbody>
                {filteredCoverage.map((row) => (
                  <tr key={row.area}>
                    <td>
                      <span className={`aipm-scope-pill aipm-scope-${row.scope}`}>
                        {row.scopeLabel}
                      </span>
                    </td>
                    <td>
                      <strong>{renderInlineCode(row.area)}</strong>
                    </td>
                    <td>{renderInlineCode(row.items)}</td>
                    <td>{renderInlineCode(row.rationale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="aipm-section" id="artifacts" aria-labelledby="aipm-artifacts-heading">
          <div className="aipm-section-head">
            <div>
              <h2 id="aipm-artifacts-heading">Артефакты участников и вопросы к согласованию</h2>
              <p className="aipm-section-desc">
                Что команда забирает в работу после курса и какие решения нужно утвердить перед
                сборкой коммерческого предложения.
              </p>
            </div>
          </div>

          <div className="aipm-closing-grid">
            <div className="aipm-panel aipm-closing-panel">
              <h3>Что забирает участник</h3>
              <ul className="aipm-artifacts-list">
                {AI_PM_COURSE_DATA.artifacts.map((art) => (
                  <li key={art.title}>
                    <strong>{renderInlineCode(art.title)}</strong>
                    <span>{renderInlineCode(art.detail)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aipm-panel aipm-closing-panel">
              <h3>Что фиксируем до сборки КП</h3>
              <ol className="aipm-discussion-list">
                {AI_PM_COURSE_DATA.discussionPoints.map((point) => (
                  <li key={point}>{renderInlineCode(point)}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <footer className="aipm-footer">
          <span>Денис Киселёв (Deksden) — Закрытый макет программы (noindex)</span>
          <a href="https://t.me/deksden" target="_blank" rel="noopener noreferrer">
            Telegram @deksden
          </a>
        </footer>
      </main>
    </div>
  )
}
