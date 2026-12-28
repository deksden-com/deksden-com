'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  getCaseStudyLocalized,
  getJudgeCountLabel,
  getWaveLabel,
} from '../_data/eval-i18n-en'
import { JUDGE_DATA, type JudgeRunRow, type JudgingScheme } from '../_data/judge-data'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import {
  parseJudgeUrlState,
  replaceSearchParams,
  serializeJudgeUrlState,
  type EvalFlowFilter,
  type EvalVendorFilter,
  type JudgeHSort,
  type JudgeHmFilter,
  type JudgeSliceKey,
  type JudgeTabKey,
  type RawSearchParams,
} from '../_lib/url-state'
import { useEvalLocale } from './EvalLocaleContext'
import { EvalShell } from './EvalShell'
import { HoverTooltip, type TooltipState } from './HoverTooltip'
import { Term } from './Term'

const isAuditScheme = (s: JudgingScheme) => s !== 'direct'
const shortScheme = (s: JudgingScheme) => (s === 'direct' ? 'direct' : s.replace('risk-audit:', 'audit '))
const schemeBadgeCls = (s: JudgingScheme) =>
  s === 'risk-audit:v2.1'
    ? 'ev-soft-primary'
    : s === 'risk-audit:v1'
      ? 'ev-soft-success'
      : s === 'risk-audit:v2'
        ? 'ev-soft-warning'
        : 'ev-soft-muted'

const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0)
const median = (a: number[]) => {
  if (!a.length) return 0
  const s = [...a].sort((x, y) => x - y)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
const std = (a: number[]) => {
  if (a.length < 2) return 0
  const m = mean(a)
  return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / a.length)
}
function ranks(vals: number[]) {
  const idx = vals.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v)
  const res = new Array<number>(vals.length)
  let i = 0
  while (i < idx.length) {
    let j = i + 1
    while (j < idx.length && idx[j].v === idx[i].v) j++
    const r = (i + 1 + j) / 2
    for (let k = i; k < j; k++) res[idx[k].i] = r
    i = j
  }
  return res
}
function spearman(xs: number[], ys: number[]) {
  if (xs.length < 2) return 0
  const rx = ranks(xs)
  const ry = ranks(ys)
  const mx = mean(rx)
  const my = mean(ry)
  let num = 0
  let dx = 0
  let dy = 0
  for (let i = 0; i < xs.length; i++) {
    const a = rx[i] - mx
    const b = ry[i] - my
    num += a * b
    dx += a * a
    dy += b * b
  }
  return dx && dy ? num / Math.sqrt(dx * dy) : 0
}
function kendall(xs: number[], ys: number[]) {
  const n = xs.length
  if (n < 2) return 0
  let c = 0
  let d = 0
  let tx = 0
  let ty = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = xs[i] - xs[j]
      const dy = ys[i] - ys[j]
      if (dx === 0 && dy === 0) {
        tx++
        ty++
      } else if (dx === 0) tx++
      else if (dy === 0) ty++
      else if (dx * dy > 0) c++
      else d++
    }
  }
  const den = Math.sqrt((c + d + tx) * (c + d + ty))
  return den ? (c - d) / den : 0
}

export function JudgeDashboardClient({
  heroImageSrc,
  initialSearchParams,
}: {
  heroImageSrc?: string | null
  initialSearchParams?: RawSearchParams
}) {
  const { locale, isEn } = useEvalLocale()
  const initialState = useMemo(() => parseJudgeUrlState(initialSearchParams), [initialSearchParams])

  const [tab, setTab] = useState<JudgeTabKey>(initialState.tab)
  const [slice, setSlice] = useState<JudgeSliceKey>(initialState.slice)
  const [vendor, setVendor] = useState<EvalVendorFilter>(initialState.vendor)
  const [flow, setFlow] = useState<EvalFlowFilter>(initialState.flow)
  const [hmFilter, setHmFilter] = useState<JudgeHmFilter>(initialState.hmFilter)
  const [hSort, setHSort] = useState<JudgeHSort>(initialState.hSort)
  const [hDir, setHDir] = useState<'asc' | 'desc'>(initialState.hDir)
  const [showHelp, setShowHelp] = useState(false)
  const [openCases, setOpenCases] = useState<Record<string, boolean>>(() => ({
    [JUDGE_DATA.caseStudies[0]?.id ?? '']: true,
    [JUDGE_DATA.caseStudies[1]?.id ?? '']: true,
  }))
  const [tip, setTip] = useState<TooltipState | null>(null)
  const skipNextWriteRef = useRef(true)

  useEffect(() => {
    const syncFromLocation = () => {
      const sp: RawSearchParams = {}
      const params = new URLSearchParams(window.location.search)
      for (const [k, v] of params.entries()) {
        if (!(k in sp)) sp[k] = v
      }
      const next = parseJudgeUrlState(sp)
      skipNextWriteRef.current = true
      setTab(next.tab)
      setSlice(next.slice)
      setVendor(next.vendor)
      setFlow(next.flow)
      setHmFilter(next.hmFilter)
      setHSort(next.hSort)
      setHDir(next.hDir)
    }
    syncFromLocation()
    window.addEventListener('popstate', syncFromLocation)
    return () => window.removeEventListener('popstate', syncFromLocation)
  }, [])

  useEffect(() => {
    if (skipNextWriteRef.current) {
      skipNextWriteRef.current = false
      return
    }
    replaceSearchParams(
      serializeJudgeUrlState({
        tab,
        slice,
        vendor,
        flow,
        hmFilter,
        hSort,
        hDir,
      })
    )
  }, [tab, slice, vendor, flow, hmFilter, hSort, hDir])

  const runs = useMemo(() => {
    const base =
      slice === 'canonical16'
        ? JUDGE_DATA.canonical16
        : slice === 'withHistoricalFails'
          ? [...JUDGE_DATA.canonical16, ...JUDGE_DATA.historicalStress]
          : slice === 'riskAuditV2'
            ? JUDGE_DATA.riskAuditV2
            : slice === 'riskAuditV21'
              ? JUDGE_DATA.riskAuditV21
              : slice === 'riskAuditV1'
                ? JUDGE_DATA.riskAuditV1
                : [
                    ...JUDGE_DATA.canonical16,
                    ...JUDGE_DATA.historicalStress,
                    ...JUDGE_DATA.riskAuditV2,
                    ...JUDGE_DATA.riskAuditV21,
                    ...JUDGE_DATA.riskAuditV1,
                  ]
    return base.filter((r) => {
      if (vendor !== 'all' && r.h !== vendor) return false
      if (flow !== 'all' && r.fl !== flow) return false
      return true
    })
  }, [slice, vendor, flow])

  const all33 = useMemo(
    () => [...JUDGE_DATA.canonical16, ...JUDGE_DATA.historicalStress],
    []
  )
  const v2Count = JUDGE_DATA.riskAuditV2.length
  const v21Count = JUDGE_DATA.riskAuditV21.length
  const v1Count = JUDGE_DATA.riskAuditV1.length
  const totalRunsCount = all33.length + v2Count + v21Count + v1Count

  const makeTipHandlers = (title: string, lines: string[]) => ({
    'data-has-tip': '1',
    tabIndex: 0,
    onMouseEnter: (e: React.MouseEvent) => setTip({ x: e.clientX, y: e.clientY, title, lines }),
    onMouseMove: (e: React.MouseEvent) => setTip({ x: e.clientX, y: e.clientY, title, lines }),
    onMouseLeave: () => setTip(null),
    onFocus: (e: React.FocusEvent<SVGElement | HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect()
      setTip({ x: r.left + r.width / 2, y: r.bottom, title, lines })
    },
    onBlur: () => setTip(null),
    onKeyDown: (e: React.KeyboardEvent<SVGElement | HTMLElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        const r = e.currentTarget.getBoundingClientRect()
        setTip({ x: r.left + r.width / 2, y: r.bottom, title, lines })
      } else if (e.key === 'Escape') {
        setTip(null)
      }
    },
    onClick: (e: React.MouseEvent) => {
      e.stopPropagation()
      setTip({ x: e.clientX, y: e.clientY, title, lines })
    },
  })

  const ariaSortOf = (k: typeof hSort): 'ascending' | 'descending' | 'none' =>
    hSort === k ? (hDir === 'asc' ? 'ascending' : 'descending') : 'none'

  const archetypes = useMemo(() => {
    const pass = JUDGE_DATA.canonical16
    const fail = JUDGE_DATA.historicalStress
    return [
      {
        title: isEn ? 'Claude (neutral)' : 'Claude (нейтральный)',
        badge: isEn ? 'Baseline scale' : 'Базовая линейка',
        badgeCls: 'ev-soft-success',
        k: 'c' as const,
        defPass: JUDGE_DATA.defBreakdown.canonical16[0],
        defAll: JUDGE_DATA.defBreakdown.withHistoricalFails[0],
        desc: isEn
          ? 'Shows zero family bias, maintains a steady scale, and penalizes strictly when code never reaches HEAD.'
          : 'Не подыгрывает ни одной ветке моделей, держит ровную шкалу и жёстко режет балл, если код не попал в HEAD.',
      },
      {
        title: 'Codex (gpt-6.2-sol xhigh)',
        badge: isEn ? 'Most meticulous' : 'Самый дотошный',
        badgeCls: 'ev-soft-primary',
        k: 'g' as const,
        defPass: JUDGE_DATA.defBreakdown.canonical16[1],
        defAll: JUDGE_DATA.defBreakdown.withHistoricalFails[1],
        desc: isEn
          ? 'Finds twice as many minor defects, penalizes crashes more softly (smaller Gap), and awards +1.9..+3.2 pts to own GPT models.'
          : 'Находит вдвое больше мелких недочётов, мягче наказывает за падения (меньше Gap) и докидывает +1.9..+3.2 п. своим GPT-моделям.',
      },
      {
        title: 'Agy (gemini-4-neon-xhigh)',
        badge: isEn ? 'Max PASS–FAIL Gap' : 'Макс. Gap PASS–FAIL',
        badgeCls: 'ev-soft-warning',
        k: 'a' as const,
        defPass: JUDGE_DATA.defBreakdown.canonical16[2],
        defAll: JUDGE_DATA.defBreakdown.withHistoricalFails[2],
        desc: isEn
          ? 'Cleanly separates failures from working builds (32/33 agreement with Claude), while adding +2.2 pts to its own Gemini models.'
          : 'Хорошо отделяет провалы от рабочих решений (32 из 33 совпадений с Claude), но своим Gemini ставит на +2.2 п. больше.',
      },
    ].map((item) => {
      const pv = pass.map((r) => r[item.k])
      const fv = fail.map((r) => r[item.k])
      const av = all33.map((r) => r[item.k])
      return {
        ...item,
        passMean: mean(pv).toFixed(2),
        passStd: std(pv).toFixed(2),
        allMean: mean(av).toFixed(2),
        gap: (mean(pv) - mean(fv)).toFixed(2),
      }
    })
  }, [all33, isEn])

  const localizedCases = useMemo(
    () => JUDGE_DATA.caseStudies.map((cs) => getCaseStudyLocalized(cs, locale)),
    [locale]
  )

  const sortedHeatmap = useMemo(() => {
    const list = runs.filter((r) => hmFilter === 'all' || r.sp >= 7.0)
    const dir = hDir === 'asc' ? 1 : -1
    return [...list].sort((a, b) => {
      if (hSort === 'l') return dir * a.l.localeCompare(b.l)
      return dir * (a[hSort] - b[hSort])
    })
  }, [runs, hmFilter, hSort, hDir])

  const toggleHSort = (k: typeof hSort) => {
    if (hSort === k) setHDir((d) => (d === 'desc' ? 'asc' : 'desc'))
    else {
      setHSort(k)
      setHDir(k === 'l' ? 'asc' : 'desc')
    }
  }

  const allRunsWarning =
    slice === 'allRuns' ? (
      <div className="ev-card ev-card-sm ev-between" style={{ background: 'color-mix(in srgb, var(--ev-warning) 9%, transparent)', fontSize: 12, alignItems: 'center', gap: 8 }}>
        <span>
          {isEn ? (
            <>
              <strong>Simpson&apos;s paradox:</strong> the combined slice mixes L2–L5, differing Agy/Codex/OpenCode shares, FAIL cases (only in <code>direct</code> and 1 <code>v2</code>), and counts 4 <code>4e75d3</code> cells twice (in both <code>v2</code> and <code>v2.1</code> for calibration). Compare schemes separately.
            </>
          ) : (
            <>
              <strong>Парадокс Симпсона:</strong> в общем срезе объединены L2–L5, разная доля Agy/Codex/OpenCode, FAIL-кейсы (только в <code>direct</code> и 1 <code>v2</code>), а 4 ячейки <code>4e75d3</code> входят дважды (в <code>v2</code> и в <code>v2.1</code> для калибровки). Сравнивайте схемы раздельно.
            </>
          )}
        </span>
        <div className="ev-row" style={{ gap: 5 }}>
          <button type="button" className="ev-pill ev-pill-compact ev-soft-primary" onClick={() => setSlice('riskAuditV21')}>
            {isEn ? `v2.1 only (${v21Count})` : `Только v2.1 (${v21Count})`}
          </button>
          <button type="button" className="ev-pill ev-pill-compact ev-soft-success" onClick={() => setSlice('riskAuditV1')}>
            {isEn ? `v1 only (${v1Count})` : `Только v1 (${v1Count})`}
          </button>
        </div>
      </div>
    ) : null

  const cellBadge = (v: number) =>
    v >= 93 ? 'ev-soft-success' : v >= 85 ? 'ev-soft-primary' : v >= 72 ? 'ev-soft-warning' : 'ev-soft-error'

  const ptsSuffix = isEn ? 'pts' : 'п.'

  return (
    <EvalShell
      activePage="judge"
      heroImageSrc={heroImageSrc}
      heroImageAlt={
        isEn
          ? 'Three LLM judges evaluating the same code and diff'
          : 'Три LLM-судьи оценивают один и тот же код и дифф'
      }
      showHelp={showHelp}
      onToggleHelp={() => setShowHelp((v) => !v)}
    >
      {/* Hero Header */}
      <section className="ev-card ev-stack">
        <div className="ev-row">
          <span className="ev-badge ev-soft-primary">3-Way Judge Meta-Eval</span>
          <span className="ev-badge ev-soft-muted ev-badge-wrap">
            {JUDGE_DATA.canonical16.length} direct PASS + {JUDGE_DATA.historicalStress.length} FAIL + {v2Count} v2 + {v21Count} v2.1 + {v1Count} v1 = {totalRunsCount} ({totalRunsCount * 3} {isEn ? 'verdicts' : 'вердиктов'})
          </span>
          <span className="ev-badge ev-soft-success ev-badge-wrap">
            L2 · L3 · L4 · L5 · {JUDGE_DATA.caseStudies.length} {isEn ? 'dispute case studies' : 'разборов споров'}
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.28rem, 2.5vw, 1.75rem)', lineHeight: 1.2 }}>
          {isEn ? (
            <>
              Who judged the <Term id="l2">L2</Term>–<Term id="l5">L5</Term> matrix and how: Claude vs <Term id="codex">Codex</Term> vs <Term id="agy">Agy</Term>
            </>
          ) : (
            <>
              Кто и как судил матрицу <Term id="l2">L2</Term>–<Term id="l5">L5</Term>: Claude vs <Term id="codex">Codex</Term> vs <Term id="agy">Agy</Term>
            </>
          )}
        </h1>
        <p style={{ margin: 0, color: 'var(--ev-muted)', maxWidth: 920, fontSize: 13.5 }}>
          {isEn ? (
            <>
              Comparing three <Term id="judge">LLM judges</Term> (<code>claude</code>, <code>codex:gpt-6.2-sol xhigh</code>, and{' '}
              <code>agy:gemini-4-neon-xhigh</code>) across the <Term id="judging-scheme"><code>direct</code></Term> baseline ({all33.length} L4) and three{' '}
              <Term id="risk-audit">risk-audit</Term> waves: <code>v2</code> ({v2Count} L4+L5), <code>v2.1</code> ({v21Count} L4), and <code>v1</code> ({v1Count} L2+L3), including neutral <Term id="opencode">OpenCode</Term> models. How they separate{' '}
              <Term id="discrimination-gap">PASS and FAIL</Term>, how much they favor their own family (<Term id="self-bias">Self-Bias</Term>),
              how closely their <Term id="spearman">rankings</Term> align, and where they dispute the auditor. Offline copies:{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgePdf} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                PDF report (RU)
              </a>{' '}
              and{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgesXlsx} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                XLSX workbook with formulas (RU)
              </a>
              .
            </>
          ) : (
            <>
              Сравниваю трёх <Term id="judge">LLM-судей</Term> (<code>claude</code>, <code>codex:gpt-6.2-sol xhigh</code> и{' '}
              <code>agy:gemini-4-neon-xhigh</code>) на базовом срезе <Term id="judging-scheme"><code>direct</code></Term> ({all33.length} L4) и трёх волнах{' '}
              <Term id="risk-audit">аудита рисков</Term>: <code>v2</code> ({v2Count} L4+L5), <code>v2.1</code> ({v21Count} L4) и <code>v1</code> ({v1Count} L2+L3), включая нейтральный к судьям <Term id="opencode">OpenCode</Term>. Как разделяют{' '}
              <Term id="discrimination-gap">PASS и FAIL</Term>, сколько накидывают «своим» (<Term id="self-bias">Self-Bias</Term>),
              как совпадают по <Term id="spearman">рангам</Term> и где спорят с аудитором. Офлайн-версии:{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgePdf} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                отчёт PDF
              </a>{' '}
              и{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.judgesXlsx} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                таблица XLSX с формулами
              </a>
              .
            </>
          )}
        </p>

        {/* Slice + Vendor + Flow Filters */}
        <div className="ev-card ev-card-sm ev-between" style={{ background: 'var(--ev-bg)', alignItems: 'center' }}>
          <div className="ev-row">
            <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>{isEn ? 'Slice:' : 'Выборка:'}</span>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'canonical16' ? 'active' : ''}`}
              onClick={() => setSlice('canonical16')}
            >
              direct · 24 PASS (72)
            </button>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'withHistoricalFails' ? 'active' : ''}`}
              onClick={() => setSlice('withHistoricalFails')}
            >
              direct · +9 FAIL (33 / 99)
            </button>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'riskAuditV2' ? 'active' : ''}`}
              onClick={() => setSlice('riskAuditV2')}
            >
              audit v2 · {v2Count} L4+L5 ({v2Count * 3})
            </button>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'riskAuditV21' ? 'active' : ''}`}
              onClick={() => setSlice('riskAuditV21')}
            >
              audit v2.1 · {v21Count} L4 ({v21Count * 3})
            </button>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'riskAuditV1' ? 'active' : ''}`}
              onClick={() => setSlice('riskAuditV1')}
            >
              audit v1 · {v1Count} L2+L3 ({v1Count * 3})
            </button>
            <button
              type="button"
              className={`ev-pill ev-pill-compact ${slice === 'allRuns' ? 'active' : ''}`}
              onClick={() => setSlice('allRuns')}
            >
              {isEn ? `All ${totalRunsCount} (${totalRunsCount * 3})` : `Все ${totalRunsCount} (${totalRunsCount * 3})`}
            </button>
          </div>

          <div className="ev-row">
            <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>{isEn ? 'Harness:' : 'Упряжка:'}</span>
            {(['all', 'codex', 'agy', 'opencode'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={`ev-pill ev-pill-compact ${vendor === v ? 'active' : ''}`}
                onClick={() => setVendor(v)}
              >
                {v === 'all' ? (isEn ? 'All' : 'Все') : v === 'codex' ? 'Codex' : v === 'agy' ? 'Agy' : 'OpenCode'}
              </button>
            ))}
            <span style={{ color: 'var(--ev-muted)' }}>|</span>
            <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>{isEn ? 'Flow:' : 'Флоу:'}</span>
            {(['all', 'sdlc-deep', 'sdlc-free', 'sdlc-balanced'] as const).map((f) => (
              <button
                key={f}
                type="button"
                className={`ev-pill ev-pill-compact ${flow === f ? 'active' : ''}`}
                onClick={() => setFlow(f)}
              >
                {f === 'all' ? (isEn ? 'All' : 'Все') : f.replace('sdlc-', '')}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Dynamic Archetype Cards */}
        <div className="ev-grid-3">
          {archetypes.map((a) => (
            <div key={a.k} className="ev-card ev-card-sm ev-stack" style={{ gap: 6 }}>
              <div className="ev-between" style={{ alignItems: 'center' }}>
                <strong style={{ fontSize: 14 }}>{a.title}</strong>
                <span className={`ev-badge ${a.badgeCls}`}>{a.badge}</span>
              </div>
              <div className="ev-tabular" style={{ fontSize: 12 }}>
                direct 24 PASS: Mean <strong>{a.passMean}</strong> · Std <strong>{a.passStd}</strong> · {getJudgeCountLabel(a.defPass.j, locale)}
              </div>
              <div className="ev-tabular" style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
                direct 33 (+FAIL): Mean {a.allMean} · Gap <strong>{a.gap}</strong> · {getJudgeCountLabel(a.defAll.j, locale)}
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ev-muted)' }}>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <nav className="ev-tabs" role="tablist">
        {(
          (isEn
            ? [
                ['calibration', '1. Calibration & Self-Bias'],
                ['correlations', '2. Correlations & Defects'],
                ['heatmap', '3. Score Heatmap'],
                ['cases', `4. ${JUDGE_DATA.caseStudies.length} Dispute Case Studies`],
              ]
            : [
                ['calibration', '1. Калибровка и Self-Bias'],
                ['correlations', '2. Корреляции и дефекты'],
                ['heatmap', '3. Тепловая карта оценок'],
                ['cases', `4. Разбор ${JUDGE_DATA.caseStudies.length} споров судей`],
              ]) as Array<[JudgeTabKey, string]>
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            className={`ev-tab ${tab === k ? 'active' : ''}`}
            onClick={() => setTab(k)}
          >
            {lbl}
          </button>
        ))}
      </nav>

      {/* TAB 1 */}
      {tab === 'calibration' && (
        <div className="ev-stack">
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn ? (
                    <>
                      Calibration, <Term id="discrimination-gap">Discrimination Gap</Term> &amp;{' '}
                      <Term id="spearman">Correlations</Term> (slice size: {runs.length})
                    </>
                  ) : (
                    <>
                      Калибровка, <Term id="discrimination-gap">Discrimination Gap</Term> и{' '}
                      <Term id="spearman">корреляции</Term> (в выборке: {runs.length})
                    </>
                  )}
                </h2>
              </div>
              <button type="button" className="ev-pill ev-pill-compact" onClick={() => setShowHelp((v) => !v)}>
                {isEn ? '? How to read' : '? Как читать'}
              </button>
            </div>
            {showHelp && (
              <div className="ev-help-box">
                <div>
                  {isEn ? (
                    <>
                      <Term id="discrimination-gap">Gap (PASS−FAIL)</Term> measures how sharply a judge separates passing (8/8) runs from failing ones. Switch the slice above to <code>direct · +9 FAIL (33 / 99)</code> to inspect the real Gap and{' '}
                      <Term id="spearman">Spearman ρ</Term>.
                    </>
                  ) : (
                    <>
                      <Term id="discrimination-gap">Gap (PASS−FAIL)</Term> показывает запас отделения успешных (8/8) прогонов от
                      сбойных. Переключите выборку вверху на <code>direct · +9 FAIL (33 / 99)</code>, чтобы увидеть реальный Gap и{' '}
                      <Term id="spearman">Spearman ρ</Term>.
                    </>
                  )}
                </div>
              </div>
            )}
            {allRunsWarning}

            {!runs.length ? (
              <div className="ev-card ev-card-sm ev-soft-error" style={{ fontSize: 12.5 }}>
                {isEn ? (
                  <>
                    No rows match these filters in this slice (<code>direct</code> has no OpenCode; <code>sdlc-deep</code> exists only in <code>direct</code>).
                  </>
                ) : (
                  <>
                    В этом срезе нет строк под выбранные фильтры (<code>direct</code> не содержит OpenCode; <code>sdlc-deep</code> есть только в <code>direct</code>).
                  </>
                )}
              </div>
            ) : (
            <>
            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Judge' : 'Судья'}</th>
                    <th style={{ textAlign: 'right' }}>Mean (Med)</th>
                    <th style={{ textAlign: 'right' }}>Std</th>
                    <th style={{ textAlign: 'right' }}>PASS / FAIL</th>
                    <th style={{ textAlign: 'right' }}>Gap</th>
                    <th style={{ textAlign: 'right' }}>Spec / Plan / Code</th>
                    <th style={{ textAlign: 'right' }}><Term id="essential-gate">Ess PASS</Term></th>
                    <th style={{ textAlign: 'right' }}>Agy / Codex / OC</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ['Claude (claude)', 'c', 0, 'cS'],
                      ['Codex (gpt-6.2-sol)', 'g', 1, 'gS'],
                      ['Agy (gemini-4-neon)', 'a', 2, 'aS'],
                    ] as const
                  ).map(([name, k, idx, stKey]) => {
                    const vals = runs.map((r) => r[k])
                    const pv = runs.filter((r) => r.pass).map((r) => r[k])
                    const fv = runs.filter((r) => !r.pass).map((r) => r[k])
                    const gap = pv.length && fv.length ? (mean(pv) - mean(fv)).toFixed(2) : '—'
                    const agySub = runs.filter((r) => r.h === 'agy')
                    const cdxSub = runs.filter((r) => r.h === 'codex')
                    const ocSub = runs.filter((r) => r.h === 'opencode')
                    const stAvg = [0, 1, 2]
                      .map((si) => {
                        const xs = runs.map((r) => r[stKey][si]).filter((x): x is number => x != null)
                        return xs.length ? mean(xs).toFixed(1) : '—'
                      })
                      .join(' / ')
                    const essOk = runs.filter((r) => r.ess[idx]).length
                    return (
                      <tr key={name}>
                        <td style={{ fontWeight: 600 }}>{name}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700 }}>
                          {mean(vals).toFixed(2)} ({median(vals).toFixed(1)})
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{std(vals).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {pv.length ? mean(pv).toFixed(2) : '—'} / {fv.length ? mean(fv).toFixed(2) : '—'}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700 }}>{gap}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right', color: 'var(--ev-muted)' }}>{stAvg}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{essOk}/{runs.length}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {agySub.length ? mean(agySub.map((r) => r[k])).toFixed(1) : '—'} /{' '}
                          {cdxSub.length ? mean(cdxSub.map((r) => r[k])).toFixed(1) : '—'} /{' '}
                          {ocSub.length ? mean(ocSub.map((r) => r[k])).toFixed(1) : '—'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Judge pair' : 'Пара судей'}</th>
                    <th style={{ textAlign: 'right' }}><Term id="spearman">Spearman ρ</Term></th>
                    <th style={{ textAlign: 'right' }}><Term id="kendall">Kendall τ</Term></th>
                    <th style={{ textAlign: 'right' }}><Term id="mad">Mean |Δ| (MAD)</Term></th>
                    <th style={{ textAlign: 'right' }}>Signed Δ</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Essential agreement' : 'Согласие Essential'}</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ['c', 'g', 0, 1, 'Claude vs Codex'],
                      ['c', 'a', 0, 2, 'Claude vs Agy'],
                      ['g', 'a', 1, 2, 'Codex vs Agy'],
                    ] as const
                  ).map(([x, y, ix, iy, lbl]) => {
                    const xs = runs.map((r) => r[x])
                    const ys = runs.map((r) => r[y])
                    const madVal = mean(xs.map((v, i) => Math.abs(v - ys[i])))
                    const sigVal = mean(xs.map((v, i) => v - ys[i]))
                    const essOk = runs.filter((r) => r.ess[ix] === r.ess[iy]).length
                    return (
                      <tr key={lbl}>
                        <td style={{ fontWeight: 600 }}>{lbl}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700 }}>{spearman(xs, ys).toFixed(3)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{kendall(xs, ys).toFixed(3)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{madVal.toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{sigVal > 0 ? '+' : ''}{sigVal.toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{essOk}/{runs.length}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            </>
            )}
          </section>

          <section className="ev-card ev-stack">
            <div>
              <h2 style={{ fontSize: 15.5 }}>
                {isEn ? (
                  <>
                    How much judges favor their own family (<Term id="self-bias">Self-Bias</Term> vs Claude)
                  </>
                ) : (
                  <>
                    Насколько судьи подыгрывают «своим» (<Term id="self-bias">Self-Bias</Term> к Claude)
                  </>
                )}
              </h2>
            </div>
            {!runs.length ? (
              <div style={{ fontSize: 12.5, color: 'var(--ev-muted)' }}>
                {isEn ? 'No data for the selected filter.' : 'Нет данных для выбранного фильтра.'}
              </div>
            ) : (
            <div className="ev-scroll-x">
              {(() => {
                const agySub = runs.filter((r) => r.h === 'agy')
                const cdxSub = runs.filter((r) => r.h === 'codex')
                const ocSub = runs.filter((r) => r.h === 'opencode')
                const bars = [
                  agySub.length > 0
                    ? { label: isEn ? 'Codex Δ vs Claude on Agy' : 'Codex Δ к Claude на Agy', val: mean(agySub.map((r) => r.g - r.c)), col: 'var(--ev-chart-2)', n: agySub.length }
                    : null,
                  cdxSub.length > 0
                    ? { label: isEn ? 'Codex Δ vs Claude on Codex (own)' : 'Codex Δ к Claude на Codex (свой)', val: mean(cdxSub.map((r) => r.g - r.c)), col: 'var(--ev-chart-2)', n: cdxSub.length }
                    : null,
                  ocSub.length > 0
                    ? { label: isEn ? 'Codex Δ vs Claude on OpenCode (neutral)' : 'Codex Δ к Claude на OpenCode (нейтрал)', val: mean(ocSub.map((r) => r.g - r.c)), col: 'var(--ev-chart-4)', n: ocSub.length }
                    : null,
                  cdxSub.length > 0
                    ? { label: isEn ? 'Agy Δ vs Claude on Codex' : 'Agy Δ к Claude на Codex', val: mean(cdxSub.map((r) => r.a - r.c)), col: 'var(--ev-chart-3)', n: cdxSub.length }
                    : null,
                  agySub.length > 0
                    ? { label: isEn ? 'Agy Δ vs Claude on Agy (own)' : 'Agy Δ к Claude на Agy (свой)', val: mean(agySub.map((r) => r.a - r.c)), col: 'var(--ev-chart-3)', n: agySub.length }
                    : null,
                  ocSub.length > 0
                    ? { label: isEn ? 'Agy Δ vs Claude on OpenCode (neutral)' : 'Agy Δ к Claude на OpenCode (нейтрал)', val: mean(ocSub.map((r) => r.a - r.c)), col: 'var(--ev-chart-4)', n: ocSub.length }
                    : null,
                ].filter((x): x is { label: string; val: number; col: string; n: number } => Boolean(x))
                const minV = Math.min(0, Math.floor(Math.min(...bars.map((b) => b.val))))
                const maxV = Math.max(4, Math.ceil(Math.max(...bars.map((b) => b.val)) + 1))
                const range = Math.max(1, maxV - minV)
                const w = 760
                const h = 38 + bars.length * 37
                const ml = 284
                const mr = 100
                const sx = (v: number) => ml + ((v - minV) / range) * (w - ml - mr)
                const zeroX = sx(0)
                const ticks: number[] = []
                for (let t = 0; t >= minV; t -= 2) ticks.unshift(t)
                for (let t = 2; t <= maxV; t += 2) ticks.push(t)
                return (
                  <div className="ev-stack" style={{ gap: 6 }}>
                    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 500, height: 'auto' }}>
                      {ticks.map((t) => (
                        <g key={t}>
                          <line x1={sx(t)} y1={14} x2={sx(t)} y2={h - 22} stroke="var(--ev-border)" strokeDasharray={t === 0 ? undefined : '3,3'} />
                          <text x={sx(t)} y={h - 6} textAnchor="middle" fill="var(--ev-muted)" fontSize="11">{t > 0 ? `+${t}` : t}</text>
                        </g>
                      ))}
                      {bars.map((b, i) => {
                        const y = 20 + i * 37
                        const bw = Math.max(2, Math.abs(sx(b.val) - zeroX))
                        const bx = b.val >= 0 ? zeroX : zeroX - bw
                        const lx = b.val >= 0 ? bx + bw + 8 : zeroX + 8
                        return (
                          <g
                            key={b.label}
                            className="ev-svg-hover"
                            {...makeTipHandlers(b.label, [
                              isEn
                                ? `Shift: ${b.val >= 0 ? '+' : ''}${b.val.toFixed(2)} ${ptsSuffix} (${b.n} runs)`
                                : `Надбавка: ${b.val >= 0 ? '+' : ''}${b.val.toFixed(2)} ${ptsSuffix} (${b.n} прогонов)`,
                            ])}
                          >
                            <text x={ml - 8} y={y + 15} textAnchor="end" fill="var(--ev-fg)" fontSize="11.5">{b.label}</text>
                            <rect x={bx} y={y} width={bw} height={21} rx={4} fill={b.col} opacity={0.88} />
                            <text x={lx} y={y + 15} fill="var(--ev-fg)" fontSize="11.5" fontWeight="700">
                              {b.val >= 0 ? '+' : ''}{b.val.toFixed(2)} (n={b.n})
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                    {(cdxSub.length === 0 || agySub.length === 0) && (() => {
                      const present = [
                        cdxSub.length > 0 && 'Codex',
                        agySub.length > 0 && 'Agy',
                        ocSub.length > 0 && 'OpenCode',
                      ].filter(Boolean)
                      return (
                        <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                          {isEn ? (
                            <>
                              Harnesses in slice: {present.join(' & ') || 'none'}. Cross-family Self-Bias is evaluated on slices containing both judge harnesses (Codex and Agy — e.g. <code>direct</code> and <code>audit v2</code>).
                            </>
                          ) : (
                            <>
                              В выборке представлены: {present.join(' и ') || 'нет данных'}. Кросс-семейный Self-Bias оценивается в срезах с обеими упряжками судей (Codex и Agy — например, <code>direct</code> и <code>audit v2</code>).
                            </>
                          )}
                        </div>
                      )
                    })()}
                  </div>
                )
              })()}
            </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2 */}
      {tab === 'correlations' && (
        <div className="ev-stack">
          {allRunsWarning}
          {!runs.length ? (
            <div className="ev-card ev-card-sm ev-soft-error" style={{ fontSize: 12.5 }}>
              {isEn ? (
                <>
                  No runs match these filters in this slice (<code>direct</code> has no OpenCode; <code>sdlc-deep</code> exists only in <code>direct</code>).
                </>
              ) : (
                <>
                  В этом срезе нет прогонов под выбранные фильтры (<code>direct</code> не содержит OpenCode; <code>sdlc-deep</code> есть только в <code>direct</code>).
                </>
              )}
            </div>
          ) : (
          <div className="ev-grid-3">
            {(
              [
                ['Claude (X) vs Codex (Y)', 'c', 'g', 'Claude', 'Codex'],
                ['Claude (X) vs Agy (Y)', 'c', 'a', 'Claude', 'Agy'],
                ['Codex (X) vs Agy (Y)', 'g', 'a', 'Codex', 'Agy'],
              ] as const
            ).map(([title, fx, fy, lx, ly]) => {
              const xs = runs.map((r) => r[fx])
              const ys = runs.map((r) => r[fy])
              const rho = spearman(xs, ys).toFixed(3)
              const madVal = mean(xs.map((v, i) => Math.abs(v - ys[i]))).toFixed(2)
              const w = 360
              const h = 290
              const m = 40
              const pw = w - m * 2
              const ph = h - m * 2
              const allPts = runs.flatMap((r) => [r[fx], r[fy]])
              const minAx = allPts.length ? Math.min(55, Math.floor(Math.min(...allPts) / 5) * 5) : 55
              const spanAx = Math.max(10, 100 - minAx)
              const ticksAx = [45, 50, 60, 75, 90, 100].filter((t) => t >= minAx)
              const sc = (v: number) => m + ((Math.max(minAx, v) - minAx) / spanAx) * pw
              const sy = (v: number) => m + ph - ((Math.max(minAx, v) - minAx) / spanAx) * ph
              return (
                <section key={title} className="ev-card ev-card-sm ev-stack" style={{ gap: 6 }}>
                  <strong style={{ fontSize: 13.5 }}>{title}</strong>
                  <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>ρ = {rho} · MAD = {madVal}</div>
                  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto' }}>
                    <line x1={sc(minAx)} y1={sy(minAx)} x2={sc(100)} y2={sy(100)} stroke="var(--ev-muted)" strokeDasharray="4,4" opacity="0.6" />
                    {ticksAx.map((t) => (
                      <g key={t}>
                        <line x1={sc(t)} y1={m} x2={sc(t)} y2={h - m} stroke="var(--ev-border)" />
                        <line x1={m} y1={sy(t)} x2={w - m} y2={sy(t)} stroke="var(--ev-border)" />
                        <text x={sc(t)} y={h - m + 15} textAnchor="middle" fill="var(--ev-muted)" fontSize="11">{t}</text>
                        <text x={m - 6} y={sy(t) + 4} textAnchor="end" fill="var(--ev-muted)" fontSize="11">{t}</text>
                      </g>
                    ))}
                    {runs.map((r) => (
                      <g
                        key={r.k}
                        className="ev-svg-hover"
                        {...makeTipHandlers(r.l, [
                          `${lx}: ${r[fx]} · ${ly}: ${r[fy]}`,
                          `${isEn ? 'Checks' : 'Чеки'}: ${r.chk} · Δ=${r.sp}`,
                        ])}
                      >
                        <circle cx={sc(r[fx])} cy={sy(r[fy])} r={11} fill="transparent" />
                        <circle
                          cx={sc(r[fx])}
                          cy={sy(r[fy])}
                          r={5}
                          fill={r.pass ? 'var(--ev-success)' : 'var(--ev-error)'}
                          stroke="var(--ev-card)"
                          strokeWidth="1.2"
                        />
                      </g>
                    ))}
                  </svg>
                </section>
              )
            })}
          </div>
          )}

          <section className="ev-card ev-stack">
            <div>
              <h2 style={{ fontSize: 15.5 }}>
                {isEn
                  ? 'Defects found by each judge and their attribution'
                  : 'Сколько дефектов нашли судьи и кому их отнесли'}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn
                  ? 'Covers the full selected slice (independent of harness/flow filters).'
                  : 'Показывает весь выбранный срез (без фильтра по упряжке/флоу).'}
              </p>
            </div>
            <div className="ev-scroll-x">
              {(() => {
                const items = JUDGE_DATA.defBreakdown[slice]
                const maxT = Math.max(...items.map((i) => i.crit + i.high + i.med)) + 10
                const w = 840
                const h = 185
                const ml = 165
                const mr = 250
                const sw = (v: number) => (v / maxT) * (w - ml - mr)
                return (
                  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 560, height: 'auto' }}>
                    {items.map((it, i) => {
                      const jLabel = getJudgeCountLabel(it.j, locale)
                      const y = 20 + i * 46
                      const wC = sw(it.crit)
                      const wH = sw(it.high)
                      const wM = sw(it.med)
                      return (
                        <g key={it.j} className="ev-svg-hover" {...makeTipHandlers(jLabel, [`Critical: ${it.crit} · High: ${it.high} · Medium: ${it.med}`, it.attr])}>
                          <text x={ml - 8} y={y + 16} textAnchor="end" fill="var(--ev-fg)" fontSize="11.5" fontWeight="600">{jLabel}</text>
                          {wC > 0 && <rect x={ml} y={y} width={wC} height={22} rx={2} fill="var(--ev-error)" />}
                          {wH > 0 && <rect x={ml + wC} y={y} width={wH} height={22} rx={2} fill="var(--ev-warning)" />}
                          <rect x={ml + wC + wH} y={y} width={wM} height={22} rx={2} fill="var(--ev-primary)" opacity={0.85} />
                          <text x={ml + wC + wH + wM + 10} y={y + 15} fill="var(--ev-muted)" fontSize="11.5">{it.attr}</text>
                        </g>
                      )
                    })}
                    <text x={ml} y={h - 6} fill="var(--ev-muted)" fontSize="11">
                      {isEn
                        ? 'Red = Critical · Amber = High · Blue = Medium'
                        : 'Красный = Critical · Жёлтый = High · Синий = Medium'}
                    </text>
                  </svg>
                )
              })()}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3 */}
      {tab === 'heatmap' && (
        <section className="ev-card ev-stack">
          {allRunsWarning}
          <div className="ev-between">
            <div>
              <h2 style={{ fontSize: 15.5 }}>
                {isEn ? '3-judge score heatmap by cell' : 'Тепловая карта оценок 3 судей по ячейкам'}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn
                  ? 'Hover any score to inspect Outcome/Flow and Spec/Plan/Code breakdowns.'
                  : 'Наведите на любую оценку для разбивки Outcome/Flow и Spec/Plan/Code.'}
              </p>
            </div>
            <div className="ev-row">
              <button type="button" className={`ev-pill ev-pill-compact ${hmFilter === 'all' ? 'active' : ''}`} onClick={() => setHmFilter('all')}>
                {isEn ? 'All' : 'Все'}
              </button>
              <button type="button" className={`ev-pill ev-pill-compact ${hmFilter === 'spread' ? 'active' : ''}`} onClick={() => setHmFilter('spread')}>
                {isEn ? 'Disputes (Δ ≥ 7.0)' : 'Споры (Δ ≥ 7.0)'}
              </button>
            </div>
          </div>

          <div className="ev-scroll-x">
            <table className="ev-table">
              <thead>
                <tr>
                  <th aria-sort={ariaSortOf('l')}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('l')}>
                      {isEn ? 'Profile @ Flow' : 'Профиль @ Флоу'}
                    </button>
                  </th>
                  <th>{isEn ? 'Checks' : 'Чеки'}</th>
                  <th aria-sort={ariaSortOf('c')} style={{ textAlign: 'center' }}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('c')}>Claude</button>
                  </th>
                  <th aria-sort={ariaSortOf('g')} style={{ textAlign: 'center' }}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('g')}>Codex</button>
                  </th>
                  <th aria-sort={ariaSortOf('a')} style={{ textAlign: 'center' }}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('a')}>Agy</button>
                  </th>
                  <th aria-sort={ariaSortOf('cons')} style={{ textAlign: 'right' }}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('cons')}>3J</button>
                  </th>
                  <th aria-sort={ariaSortOf('sp')} style={{ textAlign: 'right' }}>
                    <button type="button" className="ev-sort-btn" onClick={() => toggleHSort('sp')}>Δ</button>
                  </th>
                  <th style={{ textAlign: 'center' }}><Term id="essential-gate">Ess C/G/A</Term></th>
                  <th style={{ textAlign: 'right' }}>{isEn ? 'Def C/G/A' : 'Деф C/G/A'}</th>
                </tr>
              </thead>
              <tbody>
                {sortedHeatmap.map((r: JudgeRunRow) => {
                  const same = r.ess[0] === r.ess[1] && r.ess[1] === r.ess[2]
                  const csMatch = JUDGE_DATA.caseStudies.find((c) => c.key === r.k)
                  const jTip = (jName: string, sc: number, o: number, f: number, st: Array<number | null>) =>
                    makeTipHandlers(r.l, [`${jName}: ${sc} (Out ${o} / Flow ${f})`, `Spec/Plan/Code: ${st.map((x) => x ?? '—').join(' / ')}`])
                  return (
                    <tr
                      key={r.k}
                      tabIndex={csMatch ? 0 : undefined}
                      style={{ cursor: csMatch ? 'pointer' : undefined }}
                      onKeyDown={(e) => {
                        if (csMatch && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault()
                          setOpenCases((prev) => ({ ...prev, [csMatch.id]: true }))
                          setTab('cases')
                        }
                      }}
                      onClick={() => {
                        if (!csMatch) return
                        setOpenCases((prev) => ({ ...prev, [csMatch.id]: true }))
                        setTab('cases')
                      }}
                    >
                      <td>
                        <div className="ev-row" style={{ gap: 5 }}>
                          <span className={`ev-badge ${r.ctier === 'L5' ? 'ev-soft-error' : r.ctier === 'L4' ? 'ev-soft-primary' : r.ctier === 'L3' ? 'ev-soft-warning' : 'ev-soft-muted'}`}>
                            {r.ctier}
                          </span>
                          <strong>{r.l}</strong>
                          {isAuditScheme(r.scheme) && (
                            <span
                              className={`ev-badge ${schemeBadgeCls(r.scheme)}`}
                              title={
                                r.audit
                                  ? isEn
                                    ? `Triggered risks (${r.scheme}): ${r.audit.trig} of ${r.audit.total} (${r.audit.crit}c/${r.audit.mat}m/${r.audit.strong}s)`
                                    : `Сработало рисков (${r.scheme}): ${r.audit.trig} из ${r.audit.total} (${r.audit.crit}c/${r.audit.mat}m/${r.audit.strong}s)`
                                  : isEn
                                    ? `Judged under ${r.scheme}`
                                    : `Оценено поверх ${r.scheme}`
                              }
                            >
                              {shortScheme(r.scheme)}{r.audit ? ` · ${r.audit.trig}/${r.audit.total}` : ''}
                            </span>
                          )}
                          {csMatch && <span className="ev-badge ev-soft-primary">{isEn ? 'Case ↗' : 'Разбор ↗'}</span>}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--ev-muted)' }}>
                          {getWaveLabel(r.wv, locale)}
                          {r.flowVer ? ` · v${r.flowVer}` : ''}
                          {r.disputes ? (
                            <span
                              title={
                                isEn
                                  ? `Judge disputes (Claude / Codex / Agy) against ${r.scheme} findings`
                                  : `Число диспутов судей (Claude / Codex / Agy) по находкам ${r.scheme}`
                              }
                            >
                              {` · disp ${r.disputes.join('/')}`}
                            </span>
                          ) : ''}
                        </div>
                      </td>
                      <td className="ev-tabular">{r.chk}</td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`ev-badge ev-tabular ${cellBadge(r.c)}`} {...jTip('Claude', r.c, r.cO, r.cF, r.cS)}>
                          {r.c.toFixed(1)}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`ev-badge ev-tabular ${cellBadge(r.g)}`} {...jTip('Codex', r.g, r.gO, r.gF, r.gS)}>
                          {r.g.toFixed(1)}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`ev-badge ev-tabular ${cellBadge(r.a)}`} {...jTip('Agy', r.a, r.aO, r.aF, r.aS)}>
                          {r.a.toFixed(1)}
                        </span>
                      </td>
                      <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700 }}>{r.cons.toFixed(1)}</td>
                      <td className="ev-tabular" style={{ textAlign: 'right', color: r.sp >= 10 ? 'var(--ev-error)' : undefined, fontWeight: r.sp >= 10 ? 700 : 400 }}>
                        {r.sp.toFixed(1)}
                      </td>
                      <td className="ev-tabular" style={{ textAlign: 'center', color: same ? undefined : 'var(--ev-warning)', fontWeight: same ? 400 : 700 }}>
                        {same ? '' : '⚠ '}
                        {r.ess.map((x) => (x ? '✓' : '✕')).join(' / ')}
                      </td>
                      <td className="ev-tabular" style={{ textAlign: 'right', color: 'var(--ev-muted)' }}>{r.dc.join(' / ')}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 4 */}
      {tab === 'cases' && (
        <div className="ev-stack">
          <div className="ev-card ev-card-sm ev-between" style={{ alignItems: 'center' }}>
            <strong style={{ fontSize: 13 }}>
              {isEn
                ? `${JUDGE_DATA.caseStudies.length} dispute case studies`
                : `Разбор ${JUDGE_DATA.caseStudies.length} спорных кейсов`}
            </strong>
            <div className="ev-row">
              <button
                type="button"
                className="ev-pill ev-pill-compact"
                onClick={() => setOpenCases(Object.fromEntries(JUDGE_DATA.caseStudies.map((c) => [c.id, true])))}
              >
                {isEn ? 'Expand all' : 'Развернуть все'}
              </button>
              <button type="button" className="ev-pill ev-pill-compact" onClick={() => setOpenCases({})}>
                {isEn ? 'Collapse all' : 'Свернуть все'}
              </button>
            </div>
          </div>

          {localizedCases.map((cs) => (
            <details
              key={cs.id}
              className="ev-card ev-card-sm ev-details"
              open={Boolean(openCases[cs.id])}
              onToggle={(e) => {
                const isOpen = (e.currentTarget as HTMLDetailsElement).open
                setOpenCases((prev) => ({ ...prev, [cs.id]: isOpen }))
              }}
            >
              <summary className="ev-between" style={{ alignItems: 'center' }}>
                <div className="ev-row" style={{ gap: 6 }}>
                  <span className="ev-chevron">▶</span>
                  <strong style={{ fontSize: 13 }}>{cs.title}</strong>
                </div>
                <div className="ev-row">
                  <span className="ev-badge ev-soft-primary ev-badge-wrap">{cs.badge}</span>
                  <span className="ev-badge ev-soft-success ev-badge-wrap">{cs.verdictWho}</span>
                </div>
              </summary>
              <div className="ev-stack" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ev-border)', fontSize: 12.5 }}>
                <p style={{ margin: 0 }}>{cs.summary}</p>
                <div className="ev-grid-3">
                  <div className="ev-card ev-card-sm">
                    <strong style={{ color: 'var(--ev-chart-1)' }}>Claude</strong>
                    <p style={{ margin: '4px 0 0', color: 'var(--ev-muted)' }}>{cs.claudeNote}</p>
                  </div>
                  <div className="ev-card ev-card-sm">
                    <strong style={{ color: 'var(--ev-chart-2)' }}>Codex (6.2-sol)</strong>
                    <p style={{ margin: '4px 0 0', color: 'var(--ev-muted)' }}>{cs.codexNote}</p>
                  </div>
                  <div className="ev-card ev-card-sm">
                    <strong style={{ color: 'var(--ev-chart-3)' }}>Agy (4-neon)</strong>
                    <p style={{ margin: '4px 0 0', color: 'var(--ev-muted)' }}>{cs.agyNote}</p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      )}

      <HoverTooltip tip={tip} onClose={() => setTip(null)} />
    </EvalShell>
  )
}
