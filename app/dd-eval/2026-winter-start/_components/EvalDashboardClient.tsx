'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { EVAL_DATA, type EvalRunRow, type JudgingScheme } from '../_data/eval-data'
import {
  getDomainLabel,
  getRubricLabel,
  getRunNote,
  getWaveLabel,
} from '../_data/eval-i18n-en'
import { DD_EVAL_WINTER_CONFIG } from '../_lib/config'
import {
  parseEvalUrlState,
  replaceSearchParams,
  serializeEvalUrlState,
  type EvalAspectGroup,
  type EvalClassFilter,
  type EvalFlowFilter,
  type EvalJudgeKey,
  type EvalParetoX,
  type EvalSchemeFilter,
  type EvalSortKey,
  type EvalTabKey,
  type EvalTierFilter,
  type EvalTokMode,
  type EvalVendorFilter,
  type RawSearchParams,
} from '../_lib/url-state'
import { useEvalLocale } from './EvalLocaleContext'
import { EvalShell } from './EvalShell'
import { HoverTooltip, type TooltipState } from './HoverTooltip'
import { Term } from './Term'

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)
const mean = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0)
const sampleStd = (arr: number[]) => {
  if (arr.length < 2) return 0
  const m = mean(arr)
  return Math.sqrt(arr.reduce((s, x) => s + (x - m) ** 2, 0) / (arr.length - 1))
}
const safeMean = (arr: Array<number | null | undefined>) => {
  const nums = arr.filter(isNum)
  return nums.length ? mean(nums) : null
}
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
const isIncompleteUsage = (um?: string | null) =>
  Boolean(um) && um !== 'official' && !/^measured-(\d+)\/\1$/.test(um!)
const exact3J = (r: EvalRunRow) => (isNum(r.g) && isNum(r.a) ? (r.c + r.g + r.a) / 3 : r.c)
const fmtSigned = (v: number, digits = 2, suffix = '') => `${v > 0 ? '+' : ''}${v.toFixed(digits)}${suffix}`
const pctChange = (next: number, base: number) => (base ? ((next / base - 1) * 100) : 0)
const fmtK = (n: number | null | undefined) =>
  !isNum(n) ? 'n/a' : n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : `${Math.round(n / 1000)}k`
const fmtCost = (n: number | null | undefined) => (isNum(n) ? `$${n.toFixed(2)}` : '—')
const tierBadgeCls = (t: string) =>
  t === 'L5' ? 'ev-soft-error' : t === 'L4' ? 'ev-soft-primary' : t === 'L3' ? 'ev-soft-warning' : 'ev-soft-muted'
const harnessColor = (h: string) =>
  h === 'agy' ? 'var(--ev-chart-3)' : h === 'opencode' ? 'var(--ev-chart-4)' : 'var(--ev-chart-1)'
const shortProfileId = (pr: string) =>
  pr.replace('codex-', '').replace('agy-', '').replace('opencode-go-', '').replace('opencode-', '')
const isRowPass = (r: EvalRunRow) =>
  isNum(r.cp) && isNum(r.ct) && r.ct > 0 ? r.cp === r.ct : r.pass === true
const fmtChk = (r: EvalRunRow) => {
  const ok = isRowPass(r)
  if (isNum(r.cp) && isNum(r.ct) && r.ct > 0) return ok ? `PASS ${r.cp}/${r.ct}` : `FAIL ${r.cp}/${r.ct}`
  return ok ? 'PASS' : 'FAIL'
}

const PROFILES = [
  { id: 'all', label: 'Все 21', labelEn: 'All 21' },
  { id: 'sota-codex-agy-v1', label: 'SOTA (Codex+Agy)' },
  { id: 'codex-astra-xhigh', label: 'Astra 6.2 xhigh' },
  { id: 'codex-astra-63-high', label: 'Astra 6.3 high' },
  { id: 'codex-sol-only', label: 'Sol only' },
  { id: 'codex-sol-terra', label: 'Sol + Terra' },
  { id: 'codex-terra-only', label: 'Terra only' },
  { id: 'codex-sol-luna', label: 'Sol + Luna' },
  { id: 'codex-luna-only', label: 'Luna only' },
  { id: 'codex-luna-only-max', label: 'Luna max' },
  { id: 'agy-neon-only', label: 'Neon only' },
  { id: 'agy-neon-hydrogen', label: 'Neon + Hydrogen' },
  { id: 'agy-hydrogen-only', label: 'Hydrogen only' },
  { id: 'agy-helium-xhigh-only', label: 'Helium xhigh' },
  { id: 'agy-hydrogen-xhigh-only', label: 'Hydrogen xhigh' },
  { id: 'agy-neon-helium-xhigh', label: 'Neon + Helium xhigh' },
  { id: 'agy-neon-xhigh-helium-xhigh', label: 'Neon xhigh + Helium xhigh' },
  { id: 'opencode-deepseek-v41-flash-high', label: 'DeepSeek 4.1 (1214) high' },
  { id: 'opencode-go-deepseek-v41-flash-max', label: 'DeepSeek 4.1 (1214) max' },
  { id: 'opencode-go-kimi-k32-flash-max', label: 'Kimi K3.2 Flash max' },
  { id: 'opencode-go-subq-savant-15-max', label: 'SubQ Savant 1.5 max' },
  { id: 'opencode-go-muse-ember-11-max', label: 'Muse Ember 1.1 max' },
  { id: 'opencode-go-hy41-flash-high', label: 'Hy4.1 Flash high' },
]

const VALID_RUN_KEYS = new Set(EVAL_DATA.canonical.map((r) => r.k))
const VALID_PROFILE_IDS = new Set(PROFILES.map((p) => p.id).filter((id) => id !== 'all'))

interface EvalDashboardClientProps {
  heroImageSrc?: string | null
  flowsTriptychSrc?: string | null
  initialSearchParams?: RawSearchParams
}

export function EvalDashboardClient({
  heroImageSrc,
  flowsTriptychSrc,
  initialSearchParams,
}: EvalDashboardClientProps) {
  const { locale, isEn } = useEvalLocale()
  const initialState = useMemo(
    () => parseEvalUrlState(initialSearchParams, VALID_RUN_KEYS, VALID_PROFILE_IDS),
    [initialSearchParams]
  )

  const [tab, setTab] = useState<EvalTabKey>(initialState.tab)
  const [ctier, setCtier] = useState<EvalTierFilter>(initialState.ctier)
  const [schemeFilter, setSchemeFilter] = useState<EvalSchemeFilter>(initialState.schemeFilter)
  const [includeArchive, setIncludeArchive] = useState<boolean>(initialState.includeArchive)
  const [vendor, setVendor] = useState<EvalVendorFilter>(initialState.vendor)
  const [flow, setFlow] = useState<EvalFlowFilter>(initialState.flow)
  const [tier, setTier] = useState<EvalClassFilter>(initialState.tier)
  const [selectedProfiles, setSelectedProfiles] = useState<string[]>(initialState.selectedProfiles)
  const [judge, setJudge] = useState<EvalJudgeKey>(initialState.judge)
  const [sortKey, setSortKey] = useState<EvalSortKey>(initialState.sortKey)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>(initialState.sortDir)
  const [tokMode, setTokMode] = useState<EvalTokMode>(initialState.tokMode)
  const [px, setPx] = useState<EvalParetoX>(initialState.px)
  const [agroup, setAgroup] = useState<EvalAspectGroup>(initialState.agroup)
  const [showHelp, setShowHelp] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({})
  const [tip, setTip] = useState<TooltipState | null>(null)
  const [compareKeys, setCompareKeys] = useState<string[]>(initialState.compareKeys)
  const skipNextWriteRef = useRef(true)

  const applyParsedState = (next: ReturnType<typeof parseEvalUrlState>) => {
    skipNextWriteRef.current = true
    setTab(next.tab)
    setCtier(next.ctier)
    setSchemeFilter(next.schemeFilter)
    setIncludeArchive(next.includeArchive)
    setVendor(next.vendor)
    setFlow(next.flow)
    setTier(next.tier)
    setSelectedProfiles(next.selectedProfiles)
    setJudge(next.judge)
    setSortKey(next.sortKey)
    setSortDir(next.sortDir)
    setCompareKeys(next.compareKeys)
    setTokMode(next.tokMode)
    setPx(next.px)
    setAgroup(next.agroup)
  }

  useEffect(() => {
    const syncFromLocation = () => {
      const sp: RawSearchParams = {}
      const params = new URLSearchParams(window.location.search)
      for (const [k, v] of params.entries()) {
        if (!(k in sp)) sp[k] = v
      }
      applyParsedState(parseEvalUrlState(sp, VALID_RUN_KEYS, VALID_PROFILE_IDS))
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
      serializeEvalUrlState({
        tab,
        ctier,
        schemeFilter,
        includeArchive,
        vendor,
        flow,
        tier,
        selectedProfiles,
        judge,
        sortKey,
        sortDir,
        compareKeys,
        tokMode,
        px,
        agroup,
      })
    )
  }, [
    tab,
    ctier,
    schemeFilter,
    includeArchive,
    vendor,
    flow,
    tier,
    selectedProfiles,
    judge,
    sortKey,
    sortDir,
    compareKeys,
    tokMode,
    px,
    agroup,
  ])

  const minUnit = isEn ? 'm' : 'м'
  const secUnit = isEn ? 's' : 'с'
  const ptsUnit = isEn ? 'pts' : 'п.'
  const fmtDur = (s: number | null | undefined) => (isNum(s) ? `${(s / 60).toFixed(1)}${minUnit}` : 'n/a')

  const getScore = (r: EvalRunRow): number | null => {
    if (judge === 'claude') return r.c
    if (judge === 'codex') return r.g
    if (judge === 'agy') return r.a
    return isNum(r.cons) ? r.cons : r.c
  }

  const filterRows = (ignoreCtier = false) =>
    EVAL_DATA.canonical.filter((r) => {
      if (!includeArchive && r.arch) return false
      if (schemeFilter !== 'all' && r.scheme !== schemeFilter) return false
      if (!ignoreCtier && ctier !== 'all' && r.ctier !== ctier) return false
      if (vendor !== 'all' && r.h !== vendor) return false
      if (flow !== 'all' && r.fl !== flow) return false
      if (tier !== 'all' && r.ti !== tier) return false
      if (selectedProfiles.length > 0 && !selectedProfiles.includes(r.pr)) return false
      if (judge === 'codex' && !isNum(r.g)) return false
      if (judge === 'agy' && !isNum(r.a)) return false
      return true
    })

  const toggleProfile = (id: string) => {
    if (id === 'all') {
      setSelectedProfiles([])
      return
    }
    setSelectedProfiles((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const rows = useMemo(
    () => filterRows(false),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ctier, schemeFilter, includeArchive, vendor, flow, tier, selectedProfiles, judge]
  )

  const tierSummaryRows = useMemo(
    () => filterRows(true),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [schemeFilter, includeArchive, vendor, flow, tier, selectedProfiles, judge]
  )

  const sortedRows = useMemo(() => {
    const dir = sortDir === 'asc' ? 1 : -1
    return [...rows].sort((a, b) => {
      if (sortKey === 'label') return dir * `${a.ctier}:${a.l}`.localeCompare(`${b.ctier}:${b.l}`)
      const mapVal = (r: EvalRunRow) => {
        if (sortKey === 'duration') return r.dur ?? -1
        if (sortKey === 'uncached') return r.unc ?? -1
        if (sortKey === 'output') return r.out ?? -1
        if (sortKey === 'works') return r.w ?? -1
        return getScore(r) ?? -1
      }
      return dir * (mapVal(a) - mapVal(b))
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, sortKey, sortDir, judge])

  const scopedAll = EVAL_DATA.canonical.filter((r) => includeArchive || !r.arch)
  const archCount = EVAL_DATA.canonical.filter((r) => r.arch).length
  const activeCount = EVAL_DATA.canonical.length - archCount
  const directCount = scopedAll.filter((r) => r.scheme === 'direct').length
  const auditV2Count = scopedAll.filter((r) => r.scheme === 'risk-audit:v2').length
  const auditV21Count = scopedAll.filter((r) => r.scheme === 'risk-audit:v2.1').length
  const auditV1Count = scopedAll.filter((r) => r.scheme === 'risk-audit:v1').length
  const auditTotalCount = auditV2Count + auditV21Count + auditV1Count
  const totalVerdicts = EVAL_DATA.canonical.reduce((s, r) => s + (r.judgesCount || 0), 0)
  const activeVerdicts = EVAL_DATA.canonical.filter((r) => !r.arch).reduce((s, r) => s + (r.judgesCount || 0), 0)
  const activeL2 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L2').length
  const activeL3 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L3').length
  const activeL4 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L4').length
  const activeL5 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L5').length
  const activeL4Direct = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L4' && r.scheme === 'direct').length
  const activeL4V2 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L4' && r.scheme === 'risk-audit:v2').length
  const activeL4V21 = EVAL_DATA.canonical.filter((r) => !r.arch && r.ctier === 'L4' && r.scheme === 'risk-audit:v2.1').length
  const activeAuditV1 = EVAL_DATA.canonical.filter((r) => !r.arch && r.scheme === 'risk-audit:v1').length
  const hvh3dRows = useMemo(
    () =>
      EVAL_DATA.canonical
        .filter((r) => r.expGroup === 'hvh-3d')
        .sort((a, b) => {
          const to = { L2: 2, L3: 3, L4: 4, L5: 5 }[a.ctier] - { L2: 2, L3: 3, L4: 4, L5: 5 }[b.ctier]
          if (to !== 0) return to
          if (a.fl !== b.fl) return a.fl === 'sdlc-balanced' ? -1 : 1
          return a.pr.localeCompare(b.pr)
        }),
    []
  )
  const hvhV2ArchRows = useMemo(
    () => EVAL_DATA.canonical.filter((r) => r.k.startsWith('hvh-v2::') && r.arch),
    []
  )
  const neon3x3Rows = useMemo(
    () => EVAL_DATA.canonical.filter((r) => r.expGroup === 'neon-3x3').sort((a, b) => a.k.localeCompare(b.k)),
    []
  )
  const l5OpenCodeRows = useMemo(
    () =>
      EVAL_DATA.canonical
        .filter((r) => r.expGroup === 'l5-opencode')
        .sort((a, b) => {
          const to = { L2: 2, L3: 3, L4: 4, L5: 5 }[a.ctier] - { L2: 2, L3: 3, L4: 4, L5: 5 }[b.ctier]
          if (to !== 0) return to
          return exact3J(b) - exact3J(a)
        }),
    []
  )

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

  const ariaSortOf = (k: EvalSortKey): 'ascending' | 'descending' | 'none' =>
    sortKey === k ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'

  const rowTipLines = (r: EvalRunRow): string[] => {
    const sc = getScore(r)
    const jLine =
      isNum(r.g) && isNum(r.a)
        ? `C/G/A: ${r.c}/${r.g}/${r.a} (Δ ${r.sp})`
        : `Claude (1J): ${r.c}`
    const auditLine = r.audit
      ? ` · ${shortScheme(r.scheme)}: ${r.audit.trig}/${r.audit.total} (${r.audit.crit}c/${r.audit.mat}m/${r.audit.strong}s, disp=${r.audit.disputes})`
      : ''
    return isEn
      ? [
          `Score: ${isNum(sc) ? sc.toFixed(1) : 'n/a'} · ${jLine}`,
          `Scheme: ${r.scheme}${r.flowVer ? ` · flow v${r.flowVer}` : ''}${auditLine}`,
          `Checks: ${fmtChk(r)} · Time: ${fmtDur(r.dur)} · ${r.w}w / ${r.rep}r`,
          `Uncached: ${fmtK(r.unc)} · Out: ${fmtK(r.out)} · Cache: ${isNum(r.chp) ? `${r.chp}%` : 'n/a'}${isNum(r.costApi) ? ` · API ≈ ${fmtCost(r.costApi)}` : ''}`,
        ]
      : [
          `Балл: ${isNum(sc) ? sc.toFixed(1) : 'n/a'} · ${jLine}`,
          `Схема: ${r.scheme}${r.flowVer ? ` · flow v${r.flowVer}` : ''}${auditLine}`,
          `Чеки: ${fmtChk(r)} · Время: ${fmtDur(r.dur)} · ${r.w}w / ${r.rep}r`,
          `Uncached: ${fmtK(r.unc)} · Out: ${fmtK(r.out)} · Cache: ${isNum(r.chp) ? `${r.chp}%` : 'n/a'}${isNum(r.costApi) ? ` · API ≈ ${fmtCost(r.costApi)}` : ''}`,
        ]
  }

  const toggleSort = (k: EvalSortKey) => {
    if (sortKey === k) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))
    else {
      setSortKey(k)
      setSortDir(k === 'label' ? 'asc' : 'desc')
    }
  }

  const toggleCompare = (k: string) => {
    setCompareKeys((prev) => {
      if (prev.includes(k)) {
        return prev.length > 1 ? prev.filter((x) => x !== k) : prev
      }
      const next = prev.length >= 3 ? [...prev.slice(1), k] : [...prev, k]
      return next
    })
  }

  const best = useMemo(
    () => [...rows].sort((a, b) => (getScore(b) ?? -1) - (getScore(a) ?? -1))[0],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, judge]
  )

  return (
    <EvalShell
      activePage="eval"
      heroImageSrc={heroImageSrc}
      heroImageAlt={
        isEn
          ? 'dd-eval Winter 2026 benchmark rig: L2–L5 matrix'
          : 'Зимний стенд dd-eval 2026: матрица L2–L5'
      }
      showHelp={showHelp}
      onToggleHelp={() => setShowHelp((v) => !v)}
    >
      {/* Hero Header Card */}
      <section className="ev-card ev-stack">
        <div className="ev-row">
          <span className="ev-badge ev-soft-primary">
            {isEn ? 'All evals (L2 · L3 · L4 · L5)' : 'Все эвалы (L2 · L3 · L4 · L5)'}
          </span>
          <span className="ev-badge ev-soft-muted ev-badge-wrap">
            {isEn
              ? `${activeCount} active (+${archCount} archived = ${EVAL_DATA.canonical.length})`
              : `${activeCount} активных (+${archCount} архивных = ${EVAL_DATA.canonical.length})`}
          </span>
          <span className="ev-badge ev-soft-success">
            {isEn
              ? `${totalVerdicts} verdicts (${activeVerdicts} active)`
              : `${totalVerdicts} вердиктов (${activeVerdicts} акт.)`}
          </span>
          <span className="ev-badge ev-soft-primary">audit v2.1 ({activeL4V21} L4)</span>
          <span className="ev-badge ev-soft-success">audit v1 ({activeAuditV1} L2/L3)</span>
          <span className="ev-badge ev-soft-warning">audit v2 ({activeL4V2} L4 + {activeL5} L5)</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.28rem, 2.5vw, 1.75rem)', lineHeight: 1.2 }}>
          {isEn ? (
            <>
              Winter <Term id="dd-eval">dd-eval</Term> benchmarks (L2–L5): models,{' '}
              <Term id="codex">Codex</Term>, <Term id="agy">Agy</Term> &amp; <Term id="opencode">OpenCode</Term> harnesses, and <Term id="dd-flow">SDLC</Term> flows
            </>
          ) : (
            <>
              Зимние замеры <Term id="dd-eval">dd-eval</Term> (L2–L5): модели, упряжки{' '}
              <Term id="codex">Codex</Term>, <Term id="agy">Agy</Term> и <Term id="opencode">OpenCode</Term>, потоки <Term id="dd-flow">SDLC</Term>
            </>
          )}
        </h1>
        <p style={{ margin: 0, color: 'var(--ev-muted)', maxWidth: 920, fontSize: 13.5 }}>
          {isEn ? (
            <>
              Evaluating pipelines on the full-stack <Term id="dd-tasks">dd-tasks</Term> benchmark with{' '}
              <Term id="hitl">HITL</Term>, DB concurrency via <Term id="for-update">FOR UPDATE</Term>, and <Term id="l5">L5</Term> webhooks (outbox/HMAC/SSRF). Active sample:{' '}
              {activeL2} <Term id="l2">L2</Term>, {activeL3} <Term id="l3">L3</Term>, {activeL4} <Term id="l4">L4</Term> ({activeL4Direct} <code>direct</code> + {activeL4V2} <code>v2</code> + {activeL4V21}{' '}
              <Term id="risk-audit"><code>v2.1</code></Term>), and {activeL5} <Term id="l5">L5</Term>: full 3D matrix{' '}
              <Term id="helium">Helium XHigh</Term> vs <code>Hydrogen XHigh</code>, 3+3 series{' '}
              <Term id="neon-xhigh">Neon High vs XHigh</Term>, <code>r2</code> repeats, OpenCode Go (<Term id="deepseek-v41-flash">DeepSeek v4.1 Flash rev 1214</Term>, <Term id="kimi-k32-flash">Kimi K3.2 Flash</Term>, <Term id="subq-savant-15">SubQ Savant 1.5</Term>, <Term id="muse-ember-11">Muse Ember 1.1</Term>, <Term id="hy41-flash">Hy4.1 Flash</Term>), and Codex (<Term id="gpt-61-terra">Terra 6.1 xhigh</Term>, <Term id="gpt-6-luna">Luna 6 max</Term>). Offline:{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.evalPdf} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                full PDF report (RU)
              </a>{' '}
              or{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.matrixXlsx} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                XLSX workbook with formulas (RU)
              </a>
              .
            </>
          ) : (
            <>
              Проверял пайплайны на учебном full-stack проекте <Term id="dd-tasks">dd-tasks</Term> со стадией{' '}
              <Term id="hitl">HITL</Term>, гонками в БД через <Term id="for-update">FOR UPDATE</Term> и вебхуками <Term id="l5">L5</Term> (outbox/HMAC/SSRF). В актуальной выборке{' '}
              {activeL2} <Term id="l2">L2</Term>, {activeL3} <Term id="l3">L3</Term>, {activeL4} <Term id="l4">L4</Term> ({activeL4Direct} <code>direct</code> + {activeL4V2} <code>v2</code> + {activeL4V21}{' '}
              <Term id="risk-audit"><code>v2.1</code></Term>) и {activeL5} <Term id="l5">L5</Term>: полная 3D-матрица{' '}
              <Term id="helium">Helium XHigh</Term> vs <code>Hydrogen XHigh</code>, серия 3+3{' '}
              <Term id="neon-xhigh">Neon High vs XHigh</Term>, повторы <code>r2</code>, волна OpenCode Go (<Term id="deepseek-v41-flash">DeepSeek v4.1 Flash rev 1214</Term>, <Term id="kimi-k32-flash">Kimi K3.2 Flash</Term>, <Term id="subq-savant-15">SubQ Savant 1.5</Term>, <Term id="muse-ember-11">Muse Ember 1.1</Term>, <Term id="hy41-flash">Hy4.1 Flash</Term>) и Codex (<Term id="gpt-61-terra">Terra 6.1 xhigh</Term>, <Term id="gpt-6-luna">Luna 6 max</Term>). Офлайн:{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.evalPdf} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                полный PDF-отчёт
              </a>{' '}
              или{' '}
              <a href={DD_EVAL_WINTER_CONFIG.DOWNLOADS.matrixXlsx} download style={{ color: 'var(--ev-primary)', fontWeight: 600 }}>
                таблица XLSX с формулами
              </a>
              .
            </>
          )}
        </p>

        {/* Filter Bar */}
        <div className="ev-card ev-card-sm ev-stack" style={{ background: 'var(--ev-bg)' }}>
          <div className="ev-between" style={{ alignItems: 'center' }}>
            <div className="ev-row">
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn ? 'Tier:' : 'Уровень:'}
              </span>
              {(['all', 'L2', 'L3', 'L4', 'L5'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`ev-pill ev-pill-compact ${ctier === t ? 'active' : ''}`}
                  onClick={() => setCtier(t)}
                >
                  {t === 'all'
                    ? `${isEn ? 'All' : 'Все'} (${includeArchive ? EVAL_DATA.canonical.length : activeCount})`
                    : t}
                </button>
              ))}
              <button
                type="button"
                className={`ev-pill ev-pill-compact ${includeArchive ? 'active' : ''}`}
                onClick={() => setIncludeArchive((v) => !v)}
              >
                {includeArchive
                  ? isEn
                    ? `Archive +${archCount} on`
                    : `Архив +${archCount} вкл.`
                  : isEn
                    ? 'Archive hidden'
                    : 'Архив скрыт'}
              </button>
              <span style={{ color: 'var(--ev-muted)' }}>|</span>
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                <Term id="judging-scheme">{isEn ? 'Scheme' : 'Схема'}</Term>:
              </span>
              {(
                [
                  ['all', `${isEn ? 'All' : 'Все'} (${directCount + auditTotalCount})`],
                  ['direct', `direct (${directCount})`],
                  ['risk-audit:v2.1', `v2.1 (${auditV21Count})`],
                  ['risk-audit:v1', `v1 L2/L3 (${auditV1Count})`],
                  ['risk-audit:v2', `v2 (${auditV2Count})`],
                ] as const
              ).map(([sk, lbl]) => (
                <button
                  key={sk}
                  type="button"
                  className={`ev-pill ev-pill-compact ${schemeFilter === sk ? 'active' : ''}`}
                  onClick={() => setSchemeFilter(sk)}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ev-pill ev-pill-compact ev-mobile-only"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              {mobileFiltersOpen
                ? isEn
                  ? 'Hide filters ▲'
                  : 'Скрыть фильтры ▲'
                : isEn
                  ? 'More filters ▼'
                  : 'Ещё фильтры ▼'}
            </button>
          </div>

          <div className={`ev-stack ev-filter-body ${mobileFiltersOpen ? '' : 'is-collapsed-mobile'}`} style={{ gap: 8 }}>
            <div className="ev-row">
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn ? 'Harness:' : 'Упряжка:'}
              </span>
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
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn ? 'Flow:' : 'Флоу:'}
              </span>
              {(['all', 'sdlc-deep', 'sdlc-free', 'sdlc-balanced'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`ev-pill ev-pill-compact ${flow === f ? 'active' : ''}`}
                  onClick={() => setFlow(f)}
                >
                  {f === 'all' ? (isEn ? 'All' : 'Все') : f}
                </button>
              ))}
              <span style={{ color: 'var(--ev-muted)' }}>|</span>
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn ? 'Class:' : 'Класс:'}
              </span>
              {(
                [
                  ['all', isEn ? 'All' : 'Все'],
                  ['astra', 'Astra'],
                  ['solo-senior', 'Senior solo'],
                  ['hybrid', 'Hybrid'],
                  ['solo-junior', 'Junior solo'],
                ] as Array<[EvalClassFilter, string]>
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  className={`ev-pill ev-pill-compact ${tier === k ? 'active' : ''}`}
                  onClick={() => setTier(k)}
                >
                  {lbl}
                </button>
              ))}
              <span className="ev-row" style={{ marginLeft: 'auto', gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ev-muted)' }}>
                  <Term id="judge">{isEn ? 'Judge' : 'Судья'}</Term>:
                </span>
                <select
                  value={judge}
                  onChange={(e) => setJudge(e.target.value as EvalJudgeKey)}
                  className="ev-select"
                  aria-label={isEn ? 'Select judge' : 'Выбор судьи'}
                >
                  <option value="consensus">{isEn ? 'Consensus Avg(C,G,A)' : 'Консенсус Avg(C,G,A)'}</option>
                  <option value="claude">{isEn ? 'Claude (neutral)' : 'Claude (нейтрал)'}</option>
                  <option value="codex">Codex (gpt-6.2-sol)</option>
                  <option value="agy">Agy (gemini-4-neon)</option>
                </select>
              </span>
            </div>

            <div className="ev-row">
              <span style={{ fontWeight: 600, fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn ? (
                  <>Models <span style={{ fontWeight: 400 }}>(multi)</span>:</>
                ) : (
                  <>Модели <span style={{ fontWeight: 400 }}>(мульти)</span>:</>
                )}
              </span>
              {PROFILES.map((p) => {
                const isActive =
                  p.id === 'all'
                    ? selectedProfiles.length === 0
                    : selectedProfiles.includes(p.id)
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`ev-pill ev-pill-compact ${isActive ? 'active' : ''}`}
                    onClick={() => toggleProfile(p.id)}
                  >
                    {isEn && p.labelEn ? p.labelEn : p.label}
                  </button>
                )
              })}
              {selectedProfiles.length > 0 && (
                <>
                  <span className="ev-badge ev-soft-primary">
                    {isEn ? `Selected: ${selectedProfiles.length}` : `Выбрано: ${selectedProfiles.length}`}
                  </span>
                  <button
                    type="button"
                    className="ev-pill ev-pill-compact"
                    onClick={() => setSelectedProfiles([])}
                  >
                    {isEn ? 'Clear' : 'Сбросить'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* 5 Dynamic KPIs */}
        {!rows.length ? (
          <div className="ev-card ev-card-sm ev-soft-error" style={{ fontSize: 12.5 }}>
            {isEn ? (
              <>
                No runs match this filter combination. Reset some filters (<code>risk-audit:v1</code> is L2/L3 only; <code>risk-audit:v2</code> is L4 and L5; <code>risk-audit:v2.1</code> is L4 only).
              </>
            ) : (
              <>
                Под такой фильтр нет ни одного прогона. Сбросьте часть фильтров (<code>risk-audit:v1</code> — только L2/L3; <code>risk-audit:v2</code> — L4 и L5; <code>risk-audit:v2.1</code> — только L4).
              </>
            )}
          </div>
        ) : (
          <div className="ev-grid-5">
            <div className="ev-card ev-card-sm">
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? `Slice leader (${rows.length} cells)` : `Лидер выборки (${rows.length} яч.)`}
              </div>
              <div className="ev-tabular" style={{ fontSize: 22, fontWeight: 700, color: 'var(--ev-primary)' }}>
                {best ? getScore(best)?.toFixed(1) : 'n/a'}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600 }}>
                [{best?.ctier}] {best?.l}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? 'Mean:' : 'Среднее:'} {safeMean(rows.map(getScore))?.toFixed(1) ?? 'n/a'}
              </div>
            </div>

            <div className="ev-card ev-card-sm">
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? 'Green check rate' : 'Доля зелёных чеков'}
              </div>
              <div className="ev-tabular" style={{ fontSize: 22, fontWeight: 700, color: 'var(--ev-success)' }}>
                {rows.filter(isRowPass).length} / {rows.length}
              </div>
              <div style={{ fontSize: 12 }}>
                {((rows.filter(isRowPass).length / rows.length) * 100).toFixed(1)}% {isEn ? 'passed' : 'зелёных'}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                <Term id="repairs">Repairs</Term> {isEn ? 'avg:' : 'в ср.:'} {(safeMean(rows.map((r) => r.rep)) ?? 0).toFixed(2)}
              </div>
            </div>

            <div className="ev-card ev-card-sm">
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? 'Mean duration' : 'Среднее время'}
              </div>
              <div className="ev-tabular" style={{ fontSize: 22, fontWeight: 700 }}>
                {(() => {
                  const m = safeMean(rows.map((r) => r.dur / 60))
                  return m != null ? `${m.toFixed(1)} ${isEn ? 'min' : 'мин'}` : 'n/a'
                })()}
              </div>
              <div style={{ fontSize: 12 }}>
                {isEn ? 'Min:' : 'Мин:'} {(Math.min(...rows.map((r) => r.dur)) / 60).toFixed(1)}{minUnit} · {isEn ? 'Max:' : 'Макс:'}{' '}
                {(Math.max(...rows.map((r) => r.dur)) / 60).toFixed(1)}{minUnit}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {safeMean(rows.map((r) => r.mpw))?.toFixed(2) ?? '—'} {isEn ? 'min/work' : 'мин/work'}
              </div>
            </div>

            <div className="ev-card ev-card-sm">
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                <Term id="uncached-input">Uncached</Term> / Output
              </div>
              <div className="ev-tabular" style={{ fontSize: 22, fontWeight: 700, color: 'var(--ev-warning)' }}>
                {fmtK(safeMean(rows.map((r) => r.unc)))}{' '}
                <span style={{ fontSize: 13, fontWeight: 400 }}>/ {fmtK(safeMean(rows.map((r) => r.out)))}</span>
              </div>
              <div style={{ fontSize: 12 }}>
                <Term id="cache-hit">Cache Hit</Term>: {safeMean(rows.map((r) => r.chp))?.toFixed(1) ?? 'n/a'}%
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn
                  ? `Measured on ${rows.filter((r) => isNum(r.unc)).length}/${rows.length} cells`
                  : `Замерено у ${rows.filter((r) => isNum(r.unc)).length}/${rows.length} яч.`}
              </div>
            </div>

            <div className="ev-card ev-card-sm">
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? (
                  <>Mean <Term id="works">works</Term></>
                ) : (
                  <>Среднее число <Term id="works">работ</Term></>
                )}
              </div>
              <div className="ev-tabular" style={{ fontSize: 22, fontWeight: 700 }}>
                {safeMean(rows.map((r) => r.w))?.toFixed(1) ?? 'n/a'}
              </div>
              <div style={{ fontSize: 12 }}>
                {isEn ? 'Code workers:' : 'Code-воркеров:'} {safeMean(rows.map((r) => r.cw))?.toFixed(1) ?? 'n/a'}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
                {isEn ? 'Plan-review avg:' : 'План-ревью в ср.:'} {safeMean(rows.map((r) => r.sw?.planReview))?.toFixed(1) ?? 'n/a'}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main Tabs */}
      <nav className="ev-tabs" role="tablist">
        {(
          (isEn
            ? [
                ['overview', '1. Leaderboard & Duels'],
                ['resources', '2. Resources: Time · Tokens · Workers'],
                ['aspects', '3. Aspects & Compare 2–3 Cells'],
                ['cards', `4. Cards (${rows.length}) & L2→L3→L5`],
              ]
            : [
                ['overview', '1. Лидерборд и дуэли'],
                ['resources', '2. Ресурсы: Время · Токены · Воркеры'],
                ['aspects', '3. Аспекты и сравнение 2–3 ячеек'],
                ['cards', `4. Карточки (${rows.length}) и L2→L3→L5`],
              ]) as Array<[EvalTabKey, string]>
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
      {tab === 'overview' && (
        <div className="ev-stack">
          {/* Tier Summary */}
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn
                    ? 'Summary by complexity tier (L2 · L3 · L4 · L5)'
                    : 'Сводка по уровням сложности (L2 · L3 · L4 · L5)'}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn ? (
                    <>
                      Click a row to filter the dashboard. Early <Term id="l2">L2</Term> and <Term id="l3">L3</Term> (<code>direct</code>) used 1{' '}
                      <Term id="judge">judge</Term> (Claude); <Term id="l3">L3</Term> Balanced v2, the entire <Term id="risk-audit"><code>risk-audit</code></Term> line, and <Term id="l4">L4</Term>–<Term id="l5">L5</Term> use <Term id="consensus">3-judge consensus</Term>.
                      {schemeFilter === 'all' && auditTotalCount > 0 && directCount > 0 && ' Tier rows mix direct with stricter risk-audit schemes (v1/v2/v2.1); pick a single scheme above for apples-to-apples comparisons.'}
                    </>
                  ) : (
                    <>
                      Клик по строке фильтрует дашборд. На ранних <Term id="l2">L2</Term> и <Term id="l3">L3</Term> (<code>direct</code>) — 1{' '}
                      <Term id="judge">судья</Term> (Claude); в <Term id="l3">L3</Term> Balanced v2, всей линейке <Term id="risk-audit"><code>risk-audit</code></Term> и на <Term id="l4">L4</Term>–<Term id="l5">L5</Term> — <Term id="consensus">консенсус 3 судей</Term>.
                      {schemeFilter === 'all' && auditTotalCount > 0 && directCount > 0 && ' В строках уровней смешаны direct и более строгие линейки risk-audit (v1/v2/v2.1); для честного сравнения выберите одну схему выше.'}
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Tier' : 'Уровень'}</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Cells' : 'Ячеек'}</th>
                    <th style={{ textAlign: 'right' }}>PASS</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Avg Score' : 'Ср. балл'}</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Avg Works' : 'Ср. Works'}</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Avg Time' : 'Ср. Время'}</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Avg Uncached In' : 'Ср. Uncached In'}</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Avg Output' : 'Ср. Output'}</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ['L2', 'L2 · task-priority-filter-v3'],
                      ['L3', 'L3 · workspace-roles-and-members-v3'],
                      ['L4', 'L4 · workspace-invitations-v3'],
                      ['L5', 'L5 · workspace-webhooks-outbox-v3'],
                    ] as Array<['L2' | 'L3' | 'L4' | 'L5', string]>
                  ).map(([id, title]) => {
                    const sub = tierSummaryRows.filter((r) => r.ctier === id)
                    if (!sub.length) return null
                    const passN = sub.filter(isRowPass).length
                    return (
                      <tr
                        key={id}
                        tabIndex={0}
                        style={{
                          cursor: 'pointer',
                          background: ctier === id ? 'color-mix(in srgb, var(--ev-primary) 10%, transparent)' : undefined,
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setCtier((prev) => (prev === id ? 'all' : id))
                          }
                        }}
                        onClick={() => setCtier((prev) => (prev === id ? 'all' : id))}
                      >
                        <td style={{ fontWeight: 600 }}>{title}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{sub.length}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{passN}/{sub.length}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700, color: 'var(--ev-primary)' }}>
                          {safeMean(sub.map(getScore))?.toFixed(1) ?? 'n/a'}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {safeMean(sub.map((r) => r.w))?.toFixed(1) ?? 'n/a'}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {fmtDur(safeMean(sub.map((r) => r.dur)))}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {fmtK(safeMean(sub.map((r) => r.unc)))}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {fmtK(safeMean(sub.map((r) => r.out)))}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Leaderboard */}
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn
                    ? 'Full run leaderboard (sortable & comparable)'
                    : 'Сводная таблица прогонов (сортировка и сравнение)'}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn
                    ? 'Click any row to open its card. Check 2–3 boxes to compare them side by side in tab 3.'
                    : 'Клик по строке открывает карточку ячейки. Отметьте 2–3 чекбокса для сравнения во вкладке 3.'}
                </p>
              </div>
              <button type="button" className="ev-pill ev-pill-compact" onClick={() => setShowHelp((v) => !v)}>
                {isEn ? '? How to read' : '? Как читать'}
              </button>
            </div>
            {showHelp && (
              <div className="ev-help-box">
                {isEn ? (
                  <>
                    <div>
                      <strong>Formula:</strong> <Term id="combined">Combined</Term> = 0.6 × <Term id="outcome">Outcome</Term>{' '}
                      + 0.4 × <Term id="flow-score">Flow</Term>. <Term id="uncached-input">Uncached</Term> normalizes prompt-cache differences between <Term id="codex">Codex</Term> and <Term id="agy">Agy</Term>.
                    </div>
                    <div>
                      <strong>Asterisk <code>*</code> on tokens:</strong> for early runs with <code>exit 124</code> retries (<code>measured-X/Y</code>) and newer runs missing failed turns (<code>partial-X/Y</code> with <code>X &lt; Y</code>, e.g. <code>kimi-l5-v2::free</code> <code>42/46</code>, <code>luna-l5-v2</code> <code>23/25</code> &amp; <code>22/23</code>) — lower bound over completed turns in <code>coordinator.sqlite</code>; for <code>partial-X/X</code> — marks <code>UsageSnapshot.completeness === &quot;partial&quot;</code> (e.g. <code>costUsd: null</code> or missing <code>reasoningTokens</code>; all turns measured).
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <strong>Формула:</strong> <Term id="combined">Combined</Term> = 0.6 × <Term id="outcome">Outcome</Term>{' '}
                      + 0.4 × <Term id="flow-score">Flow</Term>. <Term id="uncached-input">Uncached</Term> очищен от кэш-перекоса
                      между <Term id="codex">Codex</Term> и <Term id="agy">Agy</Term>.
                    </div>
                    <div>
                      <strong>Звёздочка <code>*</code> у токенов:</strong> для прогонов с пропущенными сбойными ходами (<code>measured-X/Y</code> или <code>partial-X/Y</code> при <code>X &lt; Y</code>, напр. <code>kimi-l5-v2::free</code> <code>42/46</code>, <code>luna-l5-v2</code> <code>23/25</code> и <code>22/23</code>) — минимум по завершённым ходам в <code>coordinator.sqlite</code>; для <code>partial-X/X</code> — пометка <code>UsageSnapshot.completeness === &quot;partial&quot;</code> (например, <code>costUsd: null</code> или отсутствующий <code>reasoningTokens</code>; все ходы замерены).
                    </div>
                  </>
                )}
              </div>
            )}
            {schemeFilter === 'all' && auditTotalCount > 0 && directCount > 0 && (
              <div className="ev-card ev-card-sm ev-between" style={{ background: 'color-mix(in srgb, var(--ev-warning) 9%, transparent)', fontSize: 12, alignItems: 'center', gap: 8 }}>
                <span>
                  {isEn ? (
                    <>
                      <strong>Comparability note:</strong> this table mixes <Term id="judging-scheme"><code>direct</code></Term> with stricter{' '}
                      <Term id="risk-catalog">risk-audit</Term> schemes (<code>v1</code>, <code>v2</code>, <code>v2.1</code>; typically ~3–5 pts lower than <code>direct</code> on L4).
                    </>
                  ) : (
                    <>
                      <strong>Внимание к сравнимости:</strong> в общей таблице смешаны <Term id="judging-scheme"><code>direct</code></Term> и более строгие линейки с{' '}
                      <Term id="risk-catalog">каталогами рисков</Term> (<code>v1</code>, <code>v2</code>, <code>v2.1</code>; на L4 обычно ниже <code>direct</code> на ~3–5 п.).
                    </>
                  )}
                </span>
                <div className="ev-row" style={{ gap: 5 }}>
                  <button type="button" className="ev-pill ev-pill-compact ev-soft-primary" onClick={() => setSchemeFilter('risk-audit:v2.1')}>
                    {isEn ? `v2.1 only (${auditV21Count})` : `Только v2.1 (${auditV21Count})`}
                  </button>
                  <button type="button" className="ev-pill ev-pill-compact ev-soft-success" onClick={() => setSchemeFilter('risk-audit:v1')}>
                    {isEn ? `v1 L2/L3 only (${auditV1Count})` : `Только v1 L2/L3 (${auditV1Count})`}
                  </button>
                  <button type="button" className="ev-pill ev-pill-compact ev-soft-warning" onClick={() => setSchemeFilter('risk-audit:v2')}>
                    {isEn ? `v2 only (${auditV2Count})` : `Только v2 (${auditV2Count})`}
                  </button>
                </div>
              </div>
            )}
            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Cmp' : 'Сравн.'}</th>
                    <th>#</th>
                    <th aria-sort={ariaSortOf('label')}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('label')}>
                        {isEn ? 'Profile @ Flow' : 'Профиль @ Флоу'}
                      </button>
                    </th>
                    <th>{isEn ? 'Checks' : 'Чеки'}</th>
                    <th aria-sort={ariaSortOf('score')} style={{ textAlign: 'right' }}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('score')}>
                        {isEn ? 'Score' : 'Балл'}
                      </button>
                    </th>
                    <th style={{ textAlign: 'right' }}>C / G / A (Δ)</th>
                    <th aria-sort={ariaSortOf('duration')} style={{ textAlign: 'right' }}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('duration')}>
                        {isEn ? 'Time' : 'Время'}
                      </button>
                    </th>
                    <th aria-sort={ariaSortOf('uncached')} style={{ textAlign: 'right' }}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('uncached')}>Uncached In</button>
                    </th>
                    <th aria-sort={ariaSortOf('output')} style={{ textAlign: 'right' }}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('output')}>Output</button>
                    </th>
                    <th aria-sort={ariaSortOf('works')} style={{ textAlign: 'right' }}>
                      <button type="button" className="ev-sort-btn" onClick={() => toggleSort('works')}>W / Rep</button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedRows.map((r, idx) => {
                    const sc = getScore(r)
                    const pass = isRowPass(r)
                    const star = r.um !== 'official' && !/^measured-(\d+)\/\1$/.test(r.um) && isNum(r.unc) ? '*' : ''
                    return (
                      <tr
                        key={r.k}
                        tabIndex={0}
                        style={{ cursor: 'pointer' }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setOpenCards((prev) => ({ ...prev, [r.k]: true }))
                            setTab('cards')
                          }
                        }}
                        onClick={() => {
                          setOpenCards((prev) => ({ ...prev, [r.k]: true }))
                          setTab('cards')
                        }}
                      >
                        <td onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={compareKeys.includes(r.k)}
                            onChange={() => toggleCompare(r.k)}
                            aria-label={isEn ? `Compare ${r.l}` : `Сравнить ${r.l}`}
                          />
                        </td>
                        <td className="ev-tabular" style={{ color: 'var(--ev-muted)' }}>{idx + 1}</td>
                        <td>
                          <div className="ev-row" style={{ gap: 5 }}>
                            <span className={`ev-badge ${tierBadgeCls(r.ctier)}`}>
                              {r.ctier}
                            </span>
                            {r.arch && (
                              <span className="ev-badge ev-soft-error">{isEn ? 'Arch' : 'Архив'}</span>
                            )}
                            {isAuditScheme(r.scheme) && (
                              <span
                                className={`ev-badge ${schemeBadgeCls(r.scheme)}`}
                                title={
                                  r.audit
                                    ? isEn
                                      ? `Triggered risks (${r.scheme}): ${r.audit.trig} of ${r.audit.total} (${r.audit.crit} critical / ${r.audit.mat} material / ${r.audit.strong} strong, judge disputes: ${r.audit.disputes})`
                                      : `Сработало рисков (${r.scheme}): ${r.audit.trig} из ${r.audit.total} (${r.audit.crit} critical / ${r.audit.mat} material / ${r.audit.strong} strong, диспутов судей: ${r.audit.disputes})`
                                    : isEn
                                      ? `Judged under ${r.scheme}`
                                      : `Оценено поверх ${r.scheme}`
                                }
                              >
                                {shortScheme(r.scheme)}{r.audit ? ` · ${r.audit.trig}/${r.audit.total}` : ''}
                              </span>
                            )}
                            {r.flowVer && (
                              <span
                                className="ev-badge ev-soft-muted"
                                title={isEn ? `Flow semantic version: ${r.flowVer}` : `Семантическая версия флоу: ${r.flowVer}`}
                              >
                                v{r.flowVer}
                              </span>
                            )}
                            <strong>{r.l}</strong>
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--ev-muted)' }}>
                            {getWaveLabel(r.wv, locale)} · {r.m}
                          </div>
                        </td>
                        <td>
                          <span className={`ev-badge ${pass ? 'ev-soft-success' : 'ev-soft-error'}`}>{fmtChk(r)}</span>
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700, fontSize: 13 }}>
                          {isNum(sc) ? sc.toFixed(1) : 'n/a'}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right', color: 'var(--ev-muted)' }}>
                          {isNum(r.g) && isNum(r.a) ? `${r.c}/${r.g}/${r.a} (${r.sp})` : `${r.c} (1J)`}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtDur(r.dur)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.unc)}{star}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.out)}{star}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.w} / {r.rep}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <div className="ev-between" style={{ alignItems: 'center', fontSize: 12 }}>
              <span style={{ color: 'var(--ev-muted)' }}>
                {isEn ? `Showing ${sortedRows.length} cells.` : `Показано ${sortedRows.length} ячеек.`}
              </span>
              <button type="button" className="ev-pill ev-soft-primary" onClick={() => setTab('aspects')}>
                {isEn
                  ? `Compare selected (${compareKeys.length}) →`
                  : `Сравнить выбранные (${compareKeys.length}) →`}
              </button>
            </div>
          </section>

          {/* Section A: Full 3D Matrix (Helium vs Hydrogen x balanced/free x L2/L3/L4) */}
          {hvh3dRows.length === 12 && (() => {
            const he = hvh3dRows.filter((r) => r.pr === 'agy-helium-xhigh-only')
            const hy = hvh3dRows.filter((r) => r.pr === 'agy-hydrogen-xhigh-only')
            const heBal = he.filter((r) => r.fl === 'sdlc-balanced')
            const heFree = he.filter((r) => r.fl === 'sdlc-free')
            const hyBal = hy.filter((r) => r.fl === 'sdlc-balanced')
            const hyFree = hy.filter((r) => r.fl === 'sdlc-free')
            const essCount = (arr: EvalRunRow[]) => arr.reduce((s, r) => s + (r.ess ? r.ess.filter(Boolean).length : 0), 0)
            const essTot = (arr: EvalRunRow[]) => arr.length * 3
            const trigSum = (arr: EvalRunRow[]) => arr.reduce((s, r) => s + (r.audit?.trig ?? 0), 0)
            const v2Crit = hvhV2ArchRows.reduce((s, r) => s + (r.audit?.crit ?? 0), 0)
            const v2Disp = hvhV2ArchRows.reduce((s, r) => s + (r.audit?.disputes ?? 0), 0)
            const v21L4 = hvh3dRows.filter((r) => r.ctier === 'L4')
            const v21Crit = v21L4.reduce((s, r) => s + (r.audit?.crit ?? 0), 0)
            const v21Disp = v21L4.reduce((s, r) => s + (r.audit?.disputes ?? 0), 0)
            const l4HeBal = v21L4.find((r) => r.pr === 'agy-helium-xhigh-only' && r.fl === 'sdlc-balanced')!
            const l4HyBal = v21L4.find((r) => r.pr === 'agy-hydrogen-xhigh-only' && r.fl === 'sdlc-balanced')!
            const l4HeFree = v21L4.find((r) => r.pr === 'agy-helium-xhigh-only' && r.fl === 'sdlc-free')!
            const l4HyFree = v21L4.find((r) => r.pr === 'agy-hydrogen-xhigh-only' && r.fl === 'sdlc-free')!
            return (
              <section className="ev-card ev-stack">
                <div>
                  <h2 style={{ fontSize: 15.5 }}>
                    {isEn ? (
                      <>
                        Full 3D matrix: <Term id="helium">Helium XHigh</Term> vs <code>Hydrogen XHigh</code> × <code>balanced</code> / <code>free</code> (L2 · L3 · L4)
                      </>
                    ) : (
                      <>
                        Полная 3D-матрица: <Term id="helium">Helium XHigh</Term> vs <code>Hydrogen XHigh</code> × <code>balanced</code> / <code>free</code> (L2 · L3 · L4)
                      </>
                    )}
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                    {isEn ? (
                      <>
                        12 cells × 3 judges = 36 verdicts on top of <Term id="risk-catalog">risk catalogs</Term> (<code>v1</code> on L2/L3 and calibrated <code>v2.1</code> on L4, 8/8 PASS and 0 repairs everywhere). Fixed experimental slice, independent of filters above.
                      </>
                    ) : (
                      <>
                        12 ячеек × 3 судьи = 36 вердиктов поверх <Term id="risk-catalog">каталогов рисков</Term> (<code>v1</code> на L2/L3 и откалиброванный <code>v2.1</code> на L4, 8/8 PASS и 0 ремонтов везде). Фиксированный срез эксперимента, независимо от фильтров выше.
                      </>
                    )}
                  </p>
                </div>
                <div className="ev-scroll-x">
                  <table className="ev-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Tier / Scheme' : 'Тир / Схема'}</th>
                        <th>{isEn ? 'Model @ Flow' : 'Модель @ Флоу'}</th>
                        <th style={{ textAlign: 'right' }}>3J (Out / Flow)</th>
                        <th style={{ textAlign: 'center' }}>{isEn ? 'Risks' : 'Риски'}</th>
                        <th style={{ textAlign: 'center' }}>Ess</th>
                        <th style={{ textAlign: 'right' }}>{isEn ? 'Time' : 'Время'}</th>
                        <th style={{ textAlign: 'right' }}>Total*</th>
                        <th style={{ textAlign: 'right' }}>Uncached* (Cache%)</th>
                        <th style={{ textAlign: 'right' }}>Reas</th>
                        <th style={{ textAlign: 'right' }}>W / R</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hvh3dRows.map((r) => {
                        const essOk = r.ess ? r.ess.filter(Boolean).length : 0
                        return (
                          <tr
                            key={r.k}
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              setOpenCards((prev) => ({ ...prev, [r.k]: true }))
                              setTab('cards')
                            }}
                          >
                            <td>
                              <span className={`ev-badge ${r.ctier === 'L4' ? 'ev-soft-primary' : r.ctier === 'L3' ? 'ev-soft-warning' : 'ev-soft-muted'}`}>{r.ctier}</span>{' '}
                              <span className={`ev-badge ${schemeBadgeCls(r.scheme)}`}>{shortScheme(r.scheme)}</span>
                            </td>
                            <td>
                              <strong>{r.pr.replace('agy-', '').replace('-xhigh-only', '')}</strong>@{r.fl.replace('sdlc-', '')}
                              <span style={{ fontSize: 11, color: 'var(--ev-muted)', marginLeft: 5 }}>v{r.flowVer}</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>
                              <strong>{exact3J(r).toFixed(2)}</strong>{' '}
                              <span style={{ color: 'var(--ev-muted)', fontSize: 11.5 }}>({r.oA.toFixed(1)}/{r.fA.toFixed(1)})</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'center' }}>
                              {r.audit ? `${r.audit.trig}/${r.audit.total}` : '—'}
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'center', color: essOk === 3 ? 'var(--ev-success)' : 'var(--ev-warning)', fontWeight: 700 }}>
                              {essOk}/3
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.dur.toFixed(1)}{secUnit}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.tot)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>
                              {fmtK(r.unc)} <span style={{ color: 'var(--ev-muted)', fontSize: 11 }}>({isNum(r.chp) ? `${r.chp}%` : 'n/a'})</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.reas)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.w} / {r.rep}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="ev-grid-3" style={{ gap: 10 }}>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-primary)', marginBottom: 4 }}>
                      H1: Helium − Hydrogen (n=6 vs n=6)
                    </div>
                    <div>
                      3J <strong>{fmtSigned(mean(he.map(exact3J)) - mean(hy.map(exact3J)), 2)}</strong> · Out{' '}
                      <strong>{fmtSigned(mean(he.map((r) => r.oA)) - mean(hy.map((r) => r.oA)), 2)}</strong> · Ess{' '}
                      <strong>{essCount(he)}/{essTot(he)} vs {essCount(hy)}/{essTot(hy)}</strong> · {isEn ? 'Risks' : 'Риски'}{' '}
                      <strong>{fmtSigned(pctChange(trigSum(he), trigSum(hy)), 1, '%')}</strong> ({trigSum(he)} vs {trigSum(hy)}).
                    </div>
                    <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                      {isEn ? 'Time' : 'Время'} {fmtSigned(pctChange(mean(he.map((r) => r.dur)), mean(hy.map((r) => r.dur))), 1, '%')} · Total{' '}
                      <strong>{fmtSigned(pctChange(mean(he.map((r) => r.tot ?? 0)), mean(hy.map((r) => r.tot ?? 0))), 1, '%')}</strong> ({fmtK(mean(he.map((r) => r.tot ?? 0)))} vs {fmtK(mean(hy.map((r) => r.tot ?? 0)))}) · Uncached{' '}
                      <strong>{fmtSigned(pctChange(mean(he.map((r) => r.unc ?? 0)), mean(hy.map((r) => r.unc ?? 0))), 1, '%')}</strong> (Works {mean(he.map((r) => r.w)).toFixed(1)} vs {mean(hy.map((r) => r.w)).toFixed(1)}).
                    </div>
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-success)', marginBottom: 4 }}>
                      H2: balanced − free ({isEn ? 'asymmetry' : 'асимметрия'})
                    </div>
                    <div>
                      <strong>Hydrogen:</strong> 3J <strong>{fmtSigned(mean(hyBal.map(exact3J)) - mean(hyFree.map(exact3J)), 2)}</strong> · Out{' '}
                      <strong>{fmtSigned(mean(hyBal.map((r) => r.oA)) - mean(hyFree.map((r) => r.oA)), 2)}</strong> · Ess{' '}
                      <strong>{essCount(hyFree)}/{essTot(hyFree)} → {essCount(hyBal)}/{essTot(hyBal)}</strong> · {isEn ? 'Risks' : 'Риски'}{' '}
                      {(mean(hyBal.map((r) => r.audit?.trig ?? 0)) - mean(hyFree.map((r) => r.audit?.trig ?? 0))).toFixed(2)}.
                    </div>
                    <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                      <strong>Helium:</strong> 3J {fmtSigned(mean(heBal.map(exact3J)) - mean(heFree.map(exact3J)), 2)} · Out{' '}
                      {fmtSigned(mean(heBal.map((r) => r.oA)) - mean(heFree.map((r) => r.oA)), 2)} · Ess{' '}
                      {essCount(heFree)}/{essTot(heFree)} → {essCount(heBal)}/{essTot(heBal)} ({isEn ? 'identical 5 risks on L3' : 'на L3 одинаковые 5 рисков'}).
                    </div>
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-warning)', marginBottom: 4 }}>
                      {isEn ? 'L4 calibration: v2 → v2.1 (4e75d3)' : 'Калибровка L4: v2 → v2.1 (4e75d3)'}
                    </div>
                    <div>
                      Critical: <strong>{v2Crit} → {v21Crit}</strong> · {isEn ? 'Judge disputes:' : 'Диспуты судей:'} <strong>{v2Disp} → {v21Disp}</strong> ({isEn ? 'SEC-02/SEC-07 split and PLAN-04 baseline fix' : 'сплит SEC-02/SEC-07 и фикс baseline PLAN-04'}).
                    </div>
                    <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                      {isEn ? 'L4 leader flipped to Helium: balanced ' : 'Лидер L4 развернулся к Helium: balanced '}
                      <strong>{exact3J(l4HeBal).toFixed(2)} vs {exact3J(l4HyBal).toFixed(2)}</strong>, free{' '}
                      <strong>{exact3J(l4HeFree).toFixed(2)} vs {exact3J(l4HyFree).toFixed(2)}</strong>.
                    </div>
                  </div>
                </div>
              </section>
            )
          })()}

          {/* Section B: Controlled 3+3 experiment (Neon High vs XHigh + Helium XHigh) */}
          {neon3x3Rows.length === 6 && (() => {
            const grpA = neon3x3Rows.filter((r) => r.pr === 'agy-neon-helium-xhigh')
            const grpB = neon3x3Rows.filter((r) => r.pr === 'agy-neon-xhigh-helium-xhigh')
            const stageMean = (arr: EvalRunRow[], idx: number) =>
              mean(arr.map((r) => mean([r.cSt?.[idx] ?? 0, r.gSt?.[idx] ?? 0, r.aSt?.[idx] ?? 0])))
            const claudePlanA = mean(grpA.map((r) => r.cSt?.[1] ?? 0))
            const claudePlanB = mean(grpB.map((r) => r.cSt?.[1] ?? 0))
            const essOk = (arr: EvalRunRow[]) => arr.reduce((s, r) => s + (r.ess ? r.ess.filter(Boolean).length : 0), 0)
            const statsOf = (arr: EvalRunRow[]) => ({
              j3: arr.map(exact3J),
              out: arr.map((r) => r.oA),
              flw: arr.map((r) => r.fA),
              trig: arr.map((r) => r.audit?.trig ?? 0),
              dur: arr.map((r) => r.dur),
              tot: arr.map((r) => r.tot ?? 0),
              unc: arr.map((r) => r.unc ?? 0),
              reas: arr.map((r) => r.reas ?? 0),
            })
            const sA = statsOf(grpA)
            const sB = statsOf(grpB)
            return (
              <section className="ev-card ev-stack">
                <div>
                  <h2 style={{ fontSize: 15.5 }}>
                    {isEn ? (
                      <>
                        Controlled 3+3 experiment (L4 <code>risk-audit:v2.1</code>): <code>Neon High</code> vs <Term id="neon-xhigh">Neon XHigh</Term> + Helium XHigh
                      </>
                    ) : (
                      <>
                        Контролируемый эксперимент 3+3 (L4 <code>risk-audit:v2.1</code>): <code>Neon High</code> vs <Term id="neon-xhigh">Neon XHigh</Term> + Helium XHigh
                      </>
                    )}
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                    {isEn ? (
                      <>
                        Series <code>0c7200</code> on <code>sdlc-balanced@2.3</code> (6 cells × 3 judges = 18 verdicts): measuring variance (SD) and ROI of <code>xhigh</code> on <code>specify/plan</code>. Fixed experimental slice, independent of filters above.
                      </>
                    ) : (
                      <>
                        Серия <code>0c7200</code> на <code>sdlc-balanced@2.3</code> (6 ячеек × 3 судьи = 18 вердиктов): оценка разброса (SD) и окупаемости <code>xhigh</code> на стадиях <code>specify/plan</code>. Фиксированный срез эксперимента, независимо от фильтров выше.
                      </>
                    )}
                  </p>
                </div>
                <div className="ev-scroll-x">
                  <table className="ev-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Group / Cell' : 'Группа / Ячейка'}</th>
                        <th style={{ textAlign: 'right' }}>3J (C / G / A)</th>
                        <th style={{ textAlign: 'right' }}>Out / Flow</th>
                        <th style={{ textAlign: 'center' }}>Ess</th>
                        <th style={{ textAlign: 'center' }}>{isEn ? 'Risks' : 'Риски'}</th>
                        <th style={{ textAlign: 'right' }}>{isEn ? 'Time' : 'Время'}</th>
                        <th style={{ textAlign: 'right' }}>Total*</th>
                        <th style={{ textAlign: 'right' }}>Uncached*</th>
                        <th style={{ textAlign: 'right' }}>Reas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {neon3x3Rows.map((r, i) => {
                        const tag = i < 3 ? `A${i + 1} (neon-high)` : `B${i - 2} (neon-xhigh)`
                        const ok = r.ess ? r.ess.filter(Boolean).length : 0
                        return (
                          <tr
                            key={r.k}
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              setOpenCards((prev) => ({ ...prev, [r.k]: true }))
                              setTab('cards')
                            }}
                          >
                            <td><strong>{tag}</strong></td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>
                              <strong>{exact3J(r).toFixed(2)}</strong>{' '}
                              <span style={{ color: 'var(--ev-muted)', fontSize: 11.5 }}>({r.c}/{r.g}/{r.a})</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.oA.toFixed(1)} / {r.fA.toFixed(1)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'center', color: ok === 3 ? 'var(--ev-success)' : 'var(--ev-warning)', fontWeight: 700 }}>{ok}/3</td>
                            <td className="ev-tabular" style={{ textAlign: 'center' }}>{r.audit ? `${r.audit.trig}/${r.audit.total}` : '—'}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.dur.toFixed(1)}{secUnit}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.tot)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.unc)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.reas)}</td>
                          </tr>
                        )
                      })}
                      <tr style={{ background: 'color-mix(in srgb, var(--ev-subtle) 65%, transparent)', fontWeight: 600 }}>
                        <td>Mean ± SD · A (neon-high)</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sA.j3).toFixed(2)} ± {sampleStd(sA.j3).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sA.out).toFixed(2)} / {mean(sA.flw).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{essOk(grpA)}/9</td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{mean(sA.trig).toFixed(2)} ± {sampleStd(sA.trig).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sA.dur).toFixed(1)} ± {sampleStd(sA.dur).toFixed(1)}{secUnit}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sA.tot))} ± {fmtK(sampleStd(sA.tot))}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sA.unc))}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sA.reas))}</td>
                      </tr>
                      <tr style={{ background: 'color-mix(in srgb, var(--ev-subtle) 65%, transparent)', fontWeight: 600 }}>
                        <td>Mean ± SD · B (neon-xhigh)</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sB.j3).toFixed(2)} ± {sampleStd(sB.j3).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sB.out).toFixed(2)} / {mean(sB.flw).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{essOk(grpB)}/9</td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{mean(sB.trig).toFixed(2)} ± {sampleStd(sB.trig).toFixed(2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{mean(sB.dur).toFixed(1)} ± {sampleStd(sB.dur).toFixed(1)}{secUnit}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sB.tot))} ± {fmtK(sampleStd(sB.tot))}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sB.unc))}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(mean(sB.reas))}</td>
                      </tr>
                      <tr style={{ background: 'color-mix(in srgb, var(--ev-primary) 9%, transparent)', fontWeight: 700 }}>
                        <td>Δ (B − A)</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtSigned(mean(sB.j3) - mean(sA.j3), 2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>
                          {fmtSigned(mean(sB.out) - mean(sA.out), 2)} / {fmtSigned(mean(sB.flw) - mean(sA.flw), 2)}
                        </td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{fmtSigned(essOk(grpB) - essOk(grpA), 0)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'center' }}>{fmtSigned(mean(sB.trig) - mean(sA.trig), 2)}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtSigned(pctChange(mean(sB.dur), mean(sA.dur)), 1, '%')}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtSigned(pctChange(mean(sB.tot), mean(sA.tot)), 1, '%')}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtSigned(pctChange(mean(sB.unc), mean(sA.unc)), 1, '%')}</td>
                        <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtSigned(pctChange(mean(sB.reas), mean(sA.reas)), 1, '%')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ fontSize: 12.2, color: 'var(--ev-muted)' }}>
                  {isEn ? (
                    <>
                      <strong>Takeaway:</strong> <code>xhigh</code> gains concentrate in planning — Specify{' '}
                      <strong>{fmtSigned(stageMean(grpB, 0) - stageMean(grpA, 0), 2)}</strong>, Plan{' '}
                      <strong>{fmtSigned(stageMean(grpB, 1) - stageMean(grpA, 1), 2)}</strong> (Claude{' '}
                      <strong>{fmtSigned(claudePlanB - claudePlanA, 2)}</strong>), Code{' '}
                      <strong>{fmtSigned(stageMean(grpB, 2) - stageMean(grpA, 2), 2)}</strong>. All three judges agree on sign (+{(mean(grpB.map((r) => r.c)) - mean(grpA.map((r) => r.c))).toFixed(2)} C, +{(mean(grpB.map((r) => r.g ?? 0)) - mean(grpA.map((r) => r.g ?? 0))).toFixed(2)} G, +{(mean(grpB.map((r) => r.a ?? 0)) - mean(grpA.map((r) => r.a ?? 0))).toFixed(2)} A), yet cost jumps +{pctChange(mean(sB.dur), mean(sA.dur)).toFixed(1)}% in time and +{pctChange(mean(sB.reas), mean(sA.reas)).toFixed(1)}% in reasoning — leaving <code>neon-high + helium-xhigh</code> as the best default.
                    </>
                  ) : (
                    <>
                      <strong>Вывод:</strong> прирост <code>xhigh</code> сосредоточен в планировании — Specify{' '}
                      <strong>{fmtSigned(stageMean(grpB, 0) - stageMean(grpA, 0), 2)}</strong>, Plan{' '}
                      <strong>{fmtSigned(stageMean(grpB, 1) - stageMean(grpA, 1), 2)}</strong> (у Claude{' '}
                      <strong>{fmtSigned(claudePlanB - claudePlanA, 2)}</strong>), Code{' '}
                      <strong>{fmtSigned(stageMean(grpB, 2) - stageMean(grpA, 2), 2)}</strong>. Все три судьи согласны по знаку (+{(mean(grpB.map((r) => r.c)) - mean(grpA.map((r) => r.c))).toFixed(2)} C, +{(mean(grpB.map((r) => r.g ?? 0)) - mean(grpA.map((r) => r.g ?? 0))).toFixed(2)} G, +{(mean(grpB.map((r) => r.a ?? 0)) - mean(grpA.map((r) => r.a ?? 0))).toFixed(2)} A), но цена растёт на +{pctChange(mean(sB.dur), mean(sA.dur)).toFixed(1)}% по времени и +{pctChange(mean(sB.reas), mean(sA.reas)).toFixed(1)}% по reasoning — оптимальным дефолтом остаётся <code>neon-high + helium-xhigh</code>.
                    </>
                  )}
                </div>
              </section>
            )
          })()}

          {/* Section C: OpenCode Value & L5 Matrix */}
          {l5OpenCodeRows.length > 0 && (() => {
            const byK = (key: string) => EVAL_DATA.canonical.find((r) => r.k === key)
            const heBalL5 = byK('l5-pilot::profile_agy-helium-xhigh-only_sdlc-balanced')
            const cdxV24L5 = byK('l5-v24::profile_codex-sol-terra_sdlc-balanced')
            const cdxV23L5 = byK('l5-pilot::profile_codex-sol-terra_sdlc-balanced')
            const dsL5Bal = byK('ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced')
            const dsL5Free = byK('ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-free')
            const dsL4Max = byK('ds-l4-v21::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced')
            const dsL3Bal = byK('ds-l3-v1::profile_opencode-go-deepseek-v41-flash-high_sdlc-balanced')
            const dsL3Free = byK('ds-l3-v1::profile_opencode-deepseek-v41-flash-high_sdlc-free')
            const heL4r2 = byK('hvh-l4-r2::profile_agy-helium-xhigh-only_sdlc-balanced')
            const heL4v21 = byK('hvh-v21::profile_agy-helium-xhigh-only_sdlc-balanced')
            const hyL5Bal = byK('hy41-l5-v2::profile_opencode-go-hy41-flash-high_sdlc-balanced')
            const kimiL4Free = byK('kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-free')
            const kimiL4Bal = byK('kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced')
            const kimiL5Bal = byK('kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced')
            const kimiL5Free = byK('kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-free')
            const museL4Free = byK('muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-free')
            const museL4Bal = byK('muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-balanced')
            const museL5Bal = byK('muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-balanced')
            const museL5Free = byK('muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-free')
            const terraL4Bal = byK('terra-l4-v21::profile_codex-terra-only_sdlc-balanced')
            const terraL4Free = byK('terra-l4-v21::profile_codex-terra-only_sdlc-free')
            const terraL5Free = byK('terra-l5-v2::profile_codex-terra-only_sdlc-free')
            const terraL5Bal = byK('terra-l5-v2::profile_codex-terra-only_sdlc-balanced')
            const lunaL4Bal = byK('luna-l4-v21::profile_codex-luna-only-max_sdlc-balanced')
            const lunaL4Free = byK('luna-l4-v21::profile_codex-luna-only-max_sdlc-free')
            const lunaL5Free = byK('luna-l5-v2::profile_codex-luna-only-max_sdlc-free')
            const lunaL5Bal = byK('luna-l5-v2::profile_codex-luna-only-max_sdlc-balanced')
            const subqL4Bal = byK('subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-balanced')
            const subqL4Free = byK('subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-free')
            const subqL5Bal = byK('subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-balanced')
            const subqL5Free = byK('subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-free')
            return (
              <section className="ev-card ev-stack">
                <div>
                  <h2 style={{ fontSize: 15.5 }}>
                    OpenCode Go + Codex (<Term id="gpt-61-terra">Terra 6.1 xhigh</Term> · <Term id="gpt-6-luna">Luna 6 max</Term> · <Term id="subq-savant-15">SubQ Savant 1.5</Term> · <Term id="deepseek-v41-flash">DeepSeek 1214</Term> · <Term id="kimi-k32-flash">Kimi K3.2</Term> · <Term id="muse-ember-11">Muse Ember 1.1</Term> · <Term id="hy41-flash">Hy4.1</Term>) {isEn ? '& ' : 'и база '}<Term id="l5">L5</Term>{isEn ? ' baseline' : ''}
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                    {isEn ? (
                      <>
                        {l5OpenCodeRows.length} active 3-judge runs (L3 <code>v1</code>, L4 <code>v2.1</code>, L5 <code>v2</code>) with estimated pay-as-you-go API equivalent (<code>opencode.db</code> / catalog rates, in / cache / out per 1M: <code>muse-ember-1.1</code> $0.07/$0.002/$0.35, <code>hy4-flash</code> $0.07/$0.003/$0.281, <code>gpt-6-luna</code> &amp; <code>subq-savant-1.5</code> $0.10/$0.01/$0.50, <code>deepseek-v4.1-flash</code> $0.15/$0.003/$0.60, <code>kimi-k3.2-flash</code> $0.30/$0.006/$1.20, <code>terra</code> $1/$0.05/$5, <code>helium</code> $1.50/$0.075/$7.50, <code>sol</code> $2/$0.10/$10; reasoning billed at output rate). Under OpenCode Go subscription this measures quota burn.
                      </>
                    ) : (
                      <>
                        {l5OpenCodeRows.length} активных 3-судейских прогонов (L3 <code>v1</code>, L4 <code>v2.1</code>, L5 <code>v2</code>) с расчётным pay-as-you-go API-эквивалентом (тарифы <code>opencode.db</code> / каталога, in / cache / out за 1M: <code>muse-ember-1.1</code> $0.07/$0.002/$0.35, <code>hy4-flash</code> $0.07/$0.003/$0.281, <code>gpt-6-luna</code> и <code>subq-savant-1.5</code> $0.10/$0.01/$0.50, <code>deepseek-v4.1-flash</code> $0.15/$0.003/$0.60, <code>kimi-k3.2-flash</code> $0.30/$0.006/$1.20, <code>terra</code> $1/$0.05/$5, <code>helium</code> $1.50/$0.075/$7.50, <code>sol</code> $2/$0.10/$10; включая reasoning по цене output). В подписке OpenCode Go это отражает расход квоты.
                      </>
                    )}
                  </p>
                </div>
                <div className="ev-scroll-x">
                  <table className="ev-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Tier / Scheme' : 'Тир / Схема'}</th>
                        <th>{isEn ? 'Model @ Flow' : 'Модель @ Флоу'}</th>
                        <th style={{ textAlign: 'right' }}>3J (Out / Flow)</th>
                        <th style={{ textAlign: 'center' }}>Ess</th>
                        <th style={{ textAlign: 'center' }}>{isEn ? 'Risks (crit)' : 'Риски (crit)'}</th>
                        <th style={{ textAlign: 'right' }}>{isEn ? 'Time' : 'Время'}</th>
                        <th style={{ textAlign: 'right' }}>Total / Unc (Cache%)</th>
                        <th style={{ textAlign: 'right' }}>{isEn ? 'API eq.' : 'API экв.'}</th>
                        <th style={{ textAlign: 'right' }}>W / R</th>
                      </tr>
                    </thead>
                    <tbody>
                      {l5OpenCodeRows.map((r) => {
                        const essOk = r.ess ? r.ess.filter(Boolean).length : 0
                        return (
                          <tr
                            key={r.k}
                            style={{ cursor: 'pointer' }}
                            onClick={() => {
                              setOpenCards((prev) => ({ ...prev, [r.k]: true }))
                              setTab('cards')
                            }}
                          >
                            <td>
                              <span className={`ev-badge ${tierBadgeCls(r.ctier)}`}>{r.ctier}</span>{' '}
                              <span className={`ev-badge ${schemeBadgeCls(r.scheme)}`}>{shortScheme(r.scheme)}</span>
                            </td>
                            <td>
                              <strong>{r.l}</strong>
                              {r.flowVer && <span style={{ fontSize: 11, color: 'var(--ev-muted)', marginLeft: 5 }}>v{r.flowVer}</span>}
                              <div style={{ fontSize: 11, color: 'var(--ev-muted)' }}>{r.m}</div>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>
                              <strong>{r.cons.toFixed(1)}</strong>{' '}
                              <span style={{ color: 'var(--ev-muted)', fontSize: 11.5 }}>({r.oA.toFixed(1)}/{r.fA.toFixed(1)})</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'center', color: essOk === 3 ? 'var(--ev-success)' : essOk === 0 ? 'var(--ev-error)' : 'var(--ev-warning)', fontWeight: 700 }}>
                              {essOk}/3
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'center' }}>
                              {r.audit ? `${r.audit.trig}/${r.audit.total} (${r.audit.crit}c)` : '—'}
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtDur(r.dur)}</td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>
                              {fmtK(r.tot)} / {fmtK(r.unc)}{' '}
                              <span style={{ color: 'var(--ev-muted)', fontSize: 11 }}>({isNum(r.chp) ? `${r.chp}%` : 'n/a'})</span>
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700, color: r.h === 'opencode' ? 'var(--ev-success)' : 'var(--ev-fg)' }}>
                              {fmtCost(r.costApi)}
                            </td>
                            <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.w} / {r.rep}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="ev-grid-2" style={{ gap: 10 }}>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-success)', marginBottom: 4 }}>
                      {isEn
                        ? 'DeepSeek v4.1 Flash (rev 1214): price/quality'
                        : 'DeepSeek v4.1 Flash (rev 1214): цена/качество'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          L4 <code>max@bal</code>: <strong>{dsL4Max?.cons.toFixed(1)}</strong> (3/3 Ess, 0 crit, <strong>{fmtCost(dsL4Max?.costApi)}</strong>) — matches Helium r2 ({heL4r2?.cons.toFixed(1)}, {fmtCost(heL4r2?.costApi)}) and v2.1 ({fmtCost(heL4v21?.costApi)}) at <strong>~15–22×</strong> lower cost.
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>max@bal</code>: <strong>{dsL5Bal?.cons.toFixed(1)}</strong> for <strong>{fmtCost(dsL5Bal?.costApi)}</strong> — parity with Codex <code>sol-terra@v2.4</code> ({cdxV24L5?.cons.toFixed(1)}, {fmtCost(cdxV24L5?.costApi)}, ~9×). <code>free → balanced@2.4</code> gained {dsL3Bal && dsL3Free ? fmtSigned(dsL3Bal.cons - dsL3Free.cons, 1) : '+6.8'} on L3 and {dsL5Bal && dsL5Free ? fmtSigned(dsL5Bal.cons - dsL5Free.cons, 1) : '+6.4'} on L5.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          L4 <code>max@bal</code>: <strong>{dsL4Max?.cons.toFixed(1)}</strong> (3/3 Ess, 0 crit, <strong>{fmtCost(dsL4Max?.costApi)}</strong>) — уровень Helium r2 ({heL4r2?.cons.toFixed(1)}, {fmtCost(heL4r2?.costApi)}) и v2.1 ({fmtCost(heL4v21?.costApi)}), дешевле в <strong>~15–22×</strong>.
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>max@bal</code>: <strong>{dsL5Bal?.cons.toFixed(1)}</strong> за <strong>{fmtCost(dsL5Bal?.costApi)}</strong> — паритет с Codex <code>sol-terra@v2.4</code> ({cdxV24L5?.cons.toFixed(1)}, {fmtCost(cdxV24L5?.costApi)}, ~9×). <code>free → balanced@2.4</code> дал {dsL3Bal && dsL3Free ? fmtSigned(dsL3Bal.cons - dsL3Free.cons, 1) : '+6.8'} на L3 и {dsL5Bal && dsL5Free ? fmtSigned(dsL5Bal.cons - dsL5Free.cons, 1) : '+6.4'} на L5.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-warning)', marginBottom: 4 }}>
                      {isEn
                        ? 'Kimi K3.2 Flash (max): tied for fewest crit risks (1 crit), heavy footprint'
                        : 'Kimi K3.2 Flash (max): минимум crit (1 crit, наравне с SubQ), тяжёлый расход'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          L5 <code>bal@2.4</code>: <strong>{kimiL5Bal?.cons.toFixed(1)}</strong> (#4 on L5, #3 among <code>balanced</code> / #2 among <code>bal@2.4</code>, <strong>{kimiL5Bal?.audit?.trig}/{kimiL5Bal?.audit?.total}</strong> risks, <strong>{kimiL5Bal?.audit?.crit} crit</strong>, 0 repairs, <code>YNN</code>), <code>free@1.0</code>: <strong>{kimiL5Free?.cons.toFixed(1)}</strong> ({kimiL5Free?.audit?.trig}/{kimiL5Free?.audit?.total}, {kimiL5Free?.audit?.crit} crit, +5.5 vs DeepSeek free), L4: <strong>{kimiL4Bal?.cons.toFixed(1)}</strong> (bal) / <strong>{kimiL4Free?.cons.toFixed(1)}</strong> (free, <code>YNY</code>).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          API eq.: <strong>{fmtCost(kimiL5Bal?.costApi)}</strong> (L5 bal, {fmtDur(kimiL5Bal?.dur)}, {fmtK(kimiL5Bal?.tot)}) / <strong>{fmtCost(kimiL5Free?.costApi)}*</strong> (L5 free, {fmtDur(kimiL5Free?.dur)}, {fmtK(kimiL5Free?.tot)} across 42/46 turns) and <strong>{fmtCost(kimiL4Bal?.costApi)}–{fmtCost(kimiL4Free?.costApi)}</strong> on L4 (<code>bal</code> cut −52% total and −34% time). <code>free → balanced@2.4</code> on L5 gave +1.6 pts and crit 3 → 1.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          L5 <code>bal@2.4</code>: <strong>{kimiL5Bal?.cons.toFixed(1)}</strong> (#4 на L5, #3 среди <code>balanced</code> / #2 среди <code>bal@2.4</code>, <strong>{kimiL5Bal?.audit?.trig}/{kimiL5Bal?.audit?.total}</strong> рисков, <strong>{kimiL5Bal?.audit?.crit} crit</strong>, 0 ремонтов, <code>YNN</code>), <code>free@1.0</code>: <strong>{kimiL5Free?.cons.toFixed(1)}</strong> ({kimiL5Free?.audit?.trig}/{kimiL5Free?.audit?.total}, {kimiL5Free?.audit?.crit} crit, +5.5 к DeepSeek free), L4: <strong>{kimiL4Bal?.cons.toFixed(1)}</strong> (bal) / <strong>{kimiL4Free?.cons.toFixed(1)}</strong> (free, <code>YNY</code>).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          API экв.: <strong>{fmtCost(kimiL5Bal?.costApi)}</strong> (L5 bal, {fmtDur(kimiL5Bal?.dur)}, {fmtK(kimiL5Bal?.tot)}) / <strong>{fmtCost(kimiL5Free?.costApi)}*</strong> (L5 free, {fmtDur(kimiL5Free?.dur)}, {fmtK(kimiL5Free?.tot)} по 42/46 ходам) и <strong>{fmtCost(kimiL4Bal?.costApi)}–{fmtCost(kimiL4Free?.costApi)}</strong> на L4 (в <code>bal</code> −52% total и −34% времени). <code>free → balanced@2.4</code> на L5 дал +1.6 п. и crit 3 → 1.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-primary)', marginBottom: 4 }}>
                      {isEn
                        ? 'Muse Ember 1.1 (max): speed & cost record ($0.90 for 4/4)'
                        : 'Muse Ember 1.1 (max): рекорд скорости и цены ($0.90 за 4/4)'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          4/4 (8/8 PASS), fastest model on L4 ({fmtDur(museL4Free?.dur)}–{fmtDur(museL4Bal?.dur)}) and L5 <code>bal</code> (<strong>{fmtDur(museL5Bal?.dur)}</strong> — faster than Helium bal {fmtDur(heBalL5?.dur)}; <code>free</code> {fmtDur(museL5Free?.dur)} vs Helium free 45.8m). L4: <strong>{museL4Free?.cons.toFixed(1)}</strong> (<code>free</code>, 8/26, 0 crit, {fmtCost(museL4Free?.costApi)}) / <strong>{museL4Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, 16/26, 2 crit, {fmtCost(museL4Bal?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5: <strong>{museL5Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, {museL5Bal?.audit?.trig}/{museL5Bal?.audit?.total}, {museL5Bal?.audit?.crit} crit, <strong>{fmtCost(museL5Bal?.costApi)}</strong>) / <strong>{museL5Free?.cons.toFixed(1)}</strong> (<code>free@1.0</code>, {museL5Free?.audit?.trig}/{museL5Free?.audit?.total}, {museL5Free?.audit?.crit} crit, {fmtCost(museL5Free?.costApi)}, 0 HITL). L5 <code>free → bal@2.4</code>: +4.0 pts, crit 4 → 2, −39% total tokens; beats Hy4.1 on risks, speed, cost, and L5 <code>free</code> (77.3 vs 78.8 on L5 <code>bal</code>), while trailing DeepSeek/Kimi on risk depth.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          4/4 (8/8 PASS) быстрее всех моделей на L4 ({fmtDur(museL4Free?.dur)}–{fmtDur(museL4Bal?.dur)}) и L5 <code>bal</code> (<strong>{fmtDur(museL5Bal?.dur)}</strong> — быстрее Helium bal {fmtDur(heBalL5?.dur)}; <code>free</code> {fmtDur(museL5Free?.dur)} vs Helium free 45.8м). L4: <strong>{museL4Free?.cons.toFixed(1)}</strong> (<code>free</code>, 8/26, 0 crit, {fmtCost(museL4Free?.costApi)}) / <strong>{museL4Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, 16/26, 2 crit, {fmtCost(museL4Bal?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5: <strong>{museL5Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, {museL5Bal?.audit?.trig}/{museL5Bal?.audit?.total}, {museL5Bal?.audit?.crit} crit, <strong>{fmtCost(museL5Bal?.costApi)}</strong>) / <strong>{museL5Free?.cons.toFixed(1)}</strong> (<code>free@1.0</code>, {museL5Free?.audit?.trig}/{museL5Free?.audit?.total}, {museL5Free?.audit?.crit} crit, {fmtCost(museL5Free?.costApi)}, 0 HITL). В L5 <code>free → bal@2.4</code>: +4.0 п., crit 4 → 2, −39% total-токенов; обходит Hy4.1 по рискам, скорости, цене и L5 <code>free</code> (при 77.3 vs 78.8 на L5 <code>bal</code>), но уступает DeepSeek/Kimi по глубине рисков.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-error)', marginBottom: 4 }}>
                      {isEn
                        ? 'Hy4.1 Flash (high): ultra-low cost, weak risk profile'
                        : 'Hy4.1 Flash (high): ультранизкая цена, слабый риск-профиль'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          L4: <strong>76.8–77.8</strong> ({fmtCost(0.14)}–{fmtCost(0.2)}), L5 <code>bal</code>: <strong>{hyL5Bal?.cons.toFixed(1)}</strong> ({fmtCost(hyL5Bal?.costApi)}), yet only <strong>1/3 Ess</strong>, 15–17 risks, and <strong>5 critical</strong> on L5 (CRYPTO-01/02, SSRF-02, CONC-03, PLAN-01).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          The paired <strong>L5 <code>sdlc-free</code> run failed</strong> (0/8 checks, 127.0m, 71.12M total / 2.07M unc, <strong>$0.48</strong> wasted) on a 300s <code>conflict-resolver</code> timeout in <code>events.ts</code> — fixed systemically in <code>dd-flow-cli</code>.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          L4: <strong>76.8–77.8</strong> ({fmtCost(0.14)}–{fmtCost(0.2)}), L5 <code>bal</code>: <strong>{hyL5Bal?.cons.toFixed(1)}</strong> ({fmtCost(hyL5Bal?.costApi)}), но лишь <strong>1/3 Ess</strong>, 15–17 рисков и <strong>5 critical</strong> на L5 (CRYPTO-01/02, SSRF-02, CONC-03, PLAN-01).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          Парный прогон <strong>L5 <code>sdlc-free</code> упал</strong> (0/8 чеков, 127.0м, 71.12M total / 2.07M unc, <strong>$0.48</strong> потрачено впустую) из-за 300s таймаута <code>conflict-resolver</code> на <code>events.ts</code> — резолвер системно исправлен в <code>dd-flow-cli</code>.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-primary)', marginBottom: 4 }}>
                      {isEn
                        ? 'gpt-6.1-terra (xhigh): 4/4 PASS, #1 bal L4 v2.1 & 80.5 L5 bal r2'
                        : 'gpt-6.1-terra (xhigh): 4/4 PASS, #1 bal L4 v2.1 и 80.5 L5 bal r2'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          L4 <code>bal@2.4</code>: <strong>{terraL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 10/26, 0 crit, {fmtDur(terraL4Bal?.dur)}, <strong>{fmtCost(terraL4Bal?.costApi)}</strong> — #1 single-model balanced on L4 v2.1, ahead of Helium r2 87.9 and DeepSeek max 87.5); L4 <code>free</code>: <strong>{terraL4Free?.cons.toFixed(1)}</strong> (<code>YYY</code>, 11/26, 1 crit, {fmtDur(terraL4Free?.dur)}, {fmtCost(terraL4Free?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>bal@2.4</code> (r2): <strong>{terraL5Bal?.cons.toFixed(1)}</strong> (<code>YNY</code>, 11/24, 2 crit, {fmtDur(terraL5Bal?.dur)}, {fmtK(terraL5Bal?.tot)}, {fmtCost(terraL5Bal?.costApi)} — r1 hit HITL loop); L5 <code>free</code>: <strong>{terraL5Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 12/24, 2 crit, {fmtDur(terraL5Free?.dur)}, <strong>{fmtK(terraL5Free?.tot)}</strong> — lowest L5 volume, {fmtCost(terraL5Free?.costApi)}).
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          L4 <code>bal@2.4</code>: <strong>{terraL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 10/26, 0 crit, {fmtDur(terraL4Bal?.dur)}, <strong>{fmtCost(terraL4Bal?.costApi)}</strong> — #1 single-model balanced на L4 v2.1, выше Helium r2 87.9 и DeepSeek max 87.5); L4 <code>free</code>: <strong>{terraL4Free?.cons.toFixed(1)}</strong> (<code>YYY</code>, 11/26, 1 crit, {fmtDur(terraL4Free?.dur)}, {fmtCost(terraL4Free?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>bal@2.4</code> (r2): <strong>{terraL5Bal?.cons.toFixed(1)}</strong> (<code>YNY</code>, 11/24, 2 crit, {fmtDur(terraL5Bal?.dur)}, {fmtK(terraL5Bal?.tot)}, {fmtCost(terraL5Bal?.costApi)} — r1 ушёл в HITL-петлю); L5 <code>free</code>: <strong>{terraL5Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 12/24, 2 crit, {fmtDur(terraL5Free?.dur)}, <strong>{fmtK(terraL5Free?.tot)}</strong> — мин. объём L5, {fmtCost(terraL5Free?.costApi)}).
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2 }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-success)', marginBottom: 4 }}>
                      {isEn
                        ? 'gpt-6-luna (max): 4/4 PASS for ≈$2.24, slow on L5'
                        : 'gpt-6-luna (max): 4/4 PASS за ≈$2.24, но медленно на L5'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          4/4 (8/8 PASS, true <code>max</code> after removing <code>dd-harness</code> clamp): L4 <code>bal@2.4</code> <strong>{lunaL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 9/26, 0 crit, 0 repairs, {fmtDur(lunaL4Bal?.dur)}, <strong>{fmtCost(lunaL4Bal?.costApi)}</strong>) / L4 <code>free</code> <strong>{lunaL4Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 13/26, 1 crit, {fmtDur(lunaL4Free?.dur)}, {fmtCost(lunaL4Free?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>free</code>: <strong>{lunaL5Free?.cons.toFixed(1)}</strong> (<code>YNN</code>, 16/24, 2 crit, {fmtDur(lunaL5Free?.dur)}, {fmtCost(lunaL5Free?.costApi)}*) / L5 <code>bal@2.4</code>: <strong>{lunaL5Bal?.cons.toFixed(1)}</strong> (<code>YNN</code>, 14/24, 4 crit, {fmtDur(lunaL5Bal?.dur)}, {fmtCost(lunaL5Bal?.costApi)}*). Beats Hy4.1, Muse Ember, and Terra free on L5 3J at sub-$1/run API eq., yet ~2.3h per L5 run.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          4/4 (8/8 PASS, честный <code>max</code> после снятия clamp в <code>dd-harness</code>): L4 <code>bal@2.4</code> <strong>{lunaL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 9/26, 0 crit, 0 ремонтов, {fmtDur(lunaL4Bal?.dur)}, <strong>{fmtCost(lunaL4Bal?.costApi)}</strong>) / L4 <code>free</code> <strong>{lunaL4Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 13/26, 1 crit, {fmtDur(lunaL4Free?.dur)}, {fmtCost(lunaL4Free?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 <code>free</code>: <strong>{lunaL5Free?.cons.toFixed(1)}</strong> (<code>YNN</code>, 16/24, 2 crit, {fmtDur(lunaL5Free?.dur)}, {fmtCost(lunaL5Free?.costApi)}*) / L5 <code>bal@2.4</code>: <strong>{lunaL5Bal?.cons.toFixed(1)}</strong> (<code>YNN</code>, 14/24, 4 crit, {fmtDur(lunaL5Bal?.dur)}, {fmtCost(lunaL5Bal?.costApi)}*). Выше Hy4.1, Muse Ember и Terra free по 3J на L5 дешевле $1/прогон, но ~2.3ч на прогон L5.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2, gridColumn: '1 / -1' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-success)', marginBottom: 4 }}>
                      {isEn
                        ? 'SubQ Savant 1.5 (max): #1 on L5 v2 (85.1, 1 crit), 0 crit on L4, heavy ~3.4h footprint'
                        : 'SubQ Savant 1.5 (max): #1 на L5 v2 (85.1, 1 crit), 0 crit на L4, тяжёлый ~3.4ч профиль'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          4/4 (8/8 PASS, 0 failures/retries, 4M context, <strong>≈$6.43 total</strong> at OpenCode Go $0.10/$0.01/$0.50; half on OpenRouter). L5 <code>bal@2.4</code>: <strong>{subqL5Bal?.cons.toFixed(1)}</strong> (<code>YNY</code>, <strong>{subqL5Bal?.audit?.trig}/{subqL5Bal?.audit?.total}</strong>, <strong>{subqL5Bal?.audit?.crit} crit</strong>: <code>SSRF-02</code> — <strong>#1 on L5 v2</strong> ahead of Helium free 84.4 / bal 84.2 and Kimi max 82.3, {fmtDur(subqL5Bal?.dur)}, {fmtK(subqL5Bal?.tot)}, {fmtCost(subqL5Bal?.costApi)}) / L5 <code>free@1.0</code>: <strong>{subqL5Free?.cons.toFixed(1)}</strong> (<code>YNN</code>, {subqL5Free?.audit?.trig}/{subqL5Free?.audit?.total}, {subqL5Free?.audit?.crit} crit, {fmtDur(subqL5Free?.dur)}, {fmtK(subqL5Free?.tot)}, {fmtCost(subqL5Free?.costApi)}; <code>free → bal</code> +5.1 pts, crit 2 → 1).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L4 <code>bal@2.4</code>: <strong>{subqL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 10/26, 0 crit, {fmtDur(subqL4Bal?.dur)}, {fmtCost(subqL4Bal?.costApi)}) / L4 <code>free@1.0</code>: <strong>{subqL4Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 8/26, <strong>0 crit even on free</strong>, {fmtDur(subqL4Free?.dur)}, {fmtCost(subqL4Free?.costApi)}). Caveats: wide judge spread (<code>Δ = 6.6–7.4</code>, Agy 87.8–89.6 vs Claude 81.2–82.6; Claude+Codex still average 83.0 on L5 bal) and heavy L5 runtime/tokens (185.5–204.8m, 140–143M tok) — best suited for background L5 runs, while Helium / Terra remain faster interactively.
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          4/4 (8/8 PASS, 0 сбоев и ретраев, контекст 4M, <strong>≈$6.43 суммарно</strong> по тарифам OpenCode Go $0.10/$0.01/$0.50; на OpenRouter вдвое дешевле). L5 <code>bal@2.4</code>: <strong>{subqL5Bal?.cons.toFixed(1)}</strong> (<code>YNY</code>, <strong>{subqL5Bal?.audit?.trig}/{subqL5Bal?.audit?.total}</strong>, <strong>{subqL5Bal?.audit?.crit} crit</strong>: <code>SSRF-02</code> — <strong>#1 на L5 v2</strong> выше Helium free 84.4 / bal 84.2 и Kimi max 82.3, {fmtDur(subqL5Bal?.dur)}, {fmtK(subqL5Bal?.tot)}, {fmtCost(subqL5Bal?.costApi)}) / L5 <code>free@1.0</code>: <strong>{subqL5Free?.cons.toFixed(1)}</strong> (<code>YNN</code>, {subqL5Free?.audit?.trig}/{subqL5Free?.audit?.total}, {subqL5Free?.audit?.crit} crit, {fmtDur(subqL5Free?.dur)}, {fmtK(subqL5Free?.tot)}, {fmtCost(subqL5Free?.costApi)}; <code>free → bal</code> +5.1 п., crit 2 → 1).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L4 <code>bal@2.4</code>: <strong>{subqL4Bal?.cons.toFixed(1)}</strong> (<code>YYY</code>, 10/26, 0 crit, {fmtDur(subqL4Bal?.dur)}, {fmtCost(subqL4Bal?.costApi)}) / L4 <code>free@1.0</code>: <strong>{subqL4Free?.cons.toFixed(1)}</strong> (<code>YNY</code>, 8/26, <strong>0 crit даже на free</strong>, {fmtDur(subqL4Free?.dur)}, {fmtCost(subqL4Free?.costApi)}). Оговорки: разброс судей (<code>Δ = 6.6–7.4</code>, Agy 87.8–89.6 vs Claude 81.2–82.6; без Agy среднее Claude+Codex на L5 bal всё равно 83.0) и тяжёлый профиль L5 (185.5–204.8м, 140–143M tok) — идеально для фоновых прогонов, тогда как Helium / Terra быстрее в интерактиве.
                        </div>
                      </>
                    )}
                  </div>
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.2, gridColumn: '1 / -1' }}>
                    <div style={{ fontWeight: 700, color: 'var(--ev-primary)', marginBottom: 4 }}>
                      {isEn ? 'L5 baseline & balanced@2.4 impact' : 'База L5 и эффект balanced@2.4'}
                    </div>
                    {isEn ? (
                      <>
                        <div>
                          <code>codex-sol-terra</code> jumped from archived <strong>{cdxV23L5?.cons.toFixed(1)}</strong> (<code>v2.3</code> FAIL, over-engineering) to <strong>{cdxV24L5?.cons.toFixed(1)}</strong> (<code>v2.4</code>, 8/8 PASS, 9/24 risks, {fmtCost(cdxV24L5?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          L5 3J leader is now <code>SubQ Savant 1.5 max</code>: <strong>{subqL5Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, 8/24, 1 crit, {fmtDur(subqL5Bal?.dur)}, {fmtCost(subqL5Bal?.costApi)}); <code>Helium XHigh</code> leads fast L5 (<strong>84.4</strong> free / <strong>{heBalL5?.cons.toFixed(1)}</strong> <code>bal@2.3</code>, {fmtDur(heBalL5?.dur)}, {fmtCost(heBalL5?.costApi)}); <code>Muse Ember 1.1</code> leads L5 speed and cost ({fmtDur(museL5Bal?.dur)} / <strong>{fmtCost(museL5Bal?.costApi)}</strong> in <code>bal@2.4</code>).
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <code>codex-sol-terra</code> вырос с архивного <strong>{cdxV23L5?.cons.toFixed(1)}</strong> (<code>v2.3</code> FAIL, оверинжиниринг) до <strong>{cdxV24L5?.cons.toFixed(1)}</strong> (<code>v2.4</code>, 8/8 PASS, 9/24 рисков, {fmtCost(cdxV24L5?.costApi)}).
                        </div>
                        <div style={{ color: 'var(--ev-muted)', marginTop: 4 }}>
                          Лидер L5 по 3J — теперь <code>SubQ Savant 1.5 max</code>: <strong>{subqL5Bal?.cons.toFixed(1)}</strong> (<code>bal@2.4</code>, 8/24, 1 crit, {fmtDur(subqL5Bal?.dur)}, {fmtCost(subqL5Bal?.costApi)}); <code>Helium XHigh</code> лидирует среди быстрых L5 (<strong>84.4</strong> free / <strong>{heBalL5?.cons.toFixed(1)}</strong> <code>bal@2.3</code>, {fmtDur(heBalL5?.dur)}, {fmtCost(heBalL5?.costApi)}); по скорости и цене L5 лидирует <code>Muse Ember 1.1</code> ({fmtDur(museL5Bal?.dur)} / <strong>{fmtCost(museL5Bal?.costApi)}</strong> в <code>bal@2.4</code>).
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>
            )
          })()}

          {/* Whisker + Highlights */}
          <section className="ev-grid-2">
            <div className="ev-card ev-stack">
              <h2 style={{ fontSize: 15.5 }}>
                {isEn ? (
                  <>Winter highlights: Terra wave &amp; <Term id="sdlc-balanced">Balanced v2</Term></>
                ) : (
                  <>Главное за зиму: волна Terra и <Term id="sdlc-balanced">Balanced v2</Term></>
                )}
              </h2>
              <div className="ev-grid-2" style={{ gap: 10 }}>
                <div className="ev-card ev-card-sm">
                  <div style={{ fontWeight: 700, color: 'var(--ev-primary)', marginBottom: 4 }}>
                    {isEn ? 'Balanced v2: Terra breakthrough (7/8 → 8/8)' : 'Balanced v2: прорыв Terra (7/8 → 8/8)'}
                  </div>
                  <div style={{ fontSize: 12.5 }}>
                    {isEn ? (
                      <>
                        After planning fixes, <code>terra-only@balanced</code> climbed to{' '}
                        <strong>89.6 Claude / 93.1 3J</strong> (0 repairs) on L4 and took <strong>89.1 (#1 in direct L3)</strong>;{' '}
                        <code>sol-terra@balanced</code> holds <strong>89.8 / 93.1</strong> in <strong>14 works</strong> at twice the speed.
                      </>
                    ) : (
                      <>
                        После правок планирования <code>terra-only@balanced</code> выросла до{' '}
                        <strong>89.6 от Claude / 93.1 в 3J</strong> (0 ремонтов) на L4 и взяла <strong>89.1 (#1 в direct L3)</strong>;{' '}
                        <code>sol-terra@balanced</code> держит <strong>89.8 / 93.1</strong> за <strong>14 работ</strong> и вдвое быстрее.
                      </>
                    )}
                  </div>
                </div>
                <div className="ev-card ev-card-sm">
                  <div style={{ fontWeight: 700, color: 'var(--ev-success)', marginBottom: 4 }}>
                    {isEn ? 'Agy + sdlc-balanced = 0 repairs' : 'Agy + sdlc-balanced = 0 ремонтов'}
                  </div>
                  <div style={{ fontSize: 12.5 }}>
                    {isEn ? (
                      <>
                        <code>agy-hydrogen-only</code> scored <strong>90.9</strong> on L2 and <strong>89.8</strong> on L4, finished in 10–14 works, and ran ~14% faster than the average Codex L4.
                      </>
                    ) : (
                      <>
                        <code>agy-hydrogen-only</code> набрала <strong>90.9</strong> на L2 и <strong>89.8</strong> на L4,
                        уложилась в 10–14 работ и сработала быстрее среднего L4 Codex (~14%).
                      </>
                    )}
                  </div>
                </div>
                <div className="ev-card ev-card-sm">
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {isEn ? 'Astra 6.2 vs Astra 6.3' : 'Astra 6.2 против Astra 6.3'}
                  </div>
                  <div style={{ fontSize: 12.5 }}>
                    {isEn ? (
                      <>
                        On <Term id="sdlc-free">sdlc-free</Term> scores are virtually tied (94.4 vs 94.1 3J), yet <code>6.3 high</code> spends <strong>31.6%</strong> fewer uncached tokens (670k) and runs 33 minutes faster on deep.
                      </>
                    ) : (
                      <>
                        В <Term id="sdlc-free">sdlc-free</Term> баллы почти одинаковые (94.4 и 94.1 в 3J), но{' '}
                        <code>6.3 high</code> тратит на <strong>31.6%</strong> меньше uncached-токенов (670k) и в deep
                        проходит быстрее на 33 минуты.
                      </>
                    )}
                  </div>
                </div>
                <div className="ev-card ev-card-sm" style={{ gridColumn: '1 / -1' }}>
                  <div style={{ fontWeight: 700, color: 'var(--ev-warning)', marginBottom: 4 }}>
                    {isEn
                      ? 'risk-audit waves: v1 (L2/L3), v2.1 (L4 3D + 3+3 + r2), L5 & OpenCode Go'
                      : 'Волны risk-audit: v1 (L2/L3), v2.1 (L4 3D + 3+3 + r2), L5 и OpenCode Go'}
                  </div>
                  <div style={{ fontSize: 12.5 }}>
                    {isEn ? (
                      <>
                        <code>sota-v23</code> scored <strong>91.1 3J</strong> under <code>risk-audit:v2</code> (<strong>5/25</strong> risks, <strong>0 crit</strong>). In the 3D matrix <Term id="helium">Helium XHigh</Term> beat <code>Hydrogen XHigh</code> (+0.44 3J, −36.9% total), and in <code>r2</code> repeats confirmed its lead on L3 (90.2 vs 88.5 bal, 91.5 vs 89.3 free) and L4 (87.9 vs 85.8). On L4 v2.1, <Term id="gpt-61-terra">Terra 6.1 xhigh</Term> <code>bal@2.4</code> hit <strong>88.0 3J</strong> (<code>YYY</code>, 0 crit, $1.19 — #1 single-model balanced) and closed 4/4 PASS after the HITL defaults fix (L5 <code>bal@2.4</code> r2: <strong>80.5</strong>, <code>YNY</code>, 11/24, 55.0m, $3.07; <code>free</code>: 78.1, 12.36M tok — min L5 volume, $1.78). <Term id="gpt-6-luna">Luna 6 max</Term> passed 4/4 (≈$2.24 total; L4 84.1/80.0, L5 79.8/79.2 <code>YNN</code> at ~139m). On <Term id="l5">L5</Term> (webhooks/outbox), <Term id="subq-savant-15">SubQ Savant 1.5 max</Term> closed 4/4 (8/8 PASS, 0 failures/retries, ≈$6.43 total) and took <strong>#1 on L5 v2</strong> in <code>bal@2.4</code>: <strong>85.1</strong> (8/24, 1 crit: <code>SSRF-02</code>, 204.8m, 140.02M tok, $2.71; <code>free</code> 80.0, L4 86.5/84.9 with 0 crit even on free). <Term id="kimi-k32-flash">Kimi K3.2 Flash max</Term> closed 4/4 (8/8 PASS): L5 <code>bal@2.4</code> <strong>82.3</strong> (#4 on L5 / #3 among <code>balanced</code> / #2 among <code>bal@2.4</code>, 9/24, 1 crit, 0 repairs, 209.5m / ≈$5.45) and <code>free@1.0</code> <strong>80.7</strong> (12/24, 3 crit, 156.4m / ≈$4.41*; L4: 85.3–86.8); <Term id="deepseek-v41-flash">DeepSeek v4.1 Flash max</Term> (<code>rev 1214</code>, <code>bal@2.4</code>) scored <strong>81.6</strong> (≈$1.08 — parity with <code>codex-sol-terra@v2.4</code> at ≈$9.89) and <strong>87.5</strong> on L4 (3/3 Ess, ≈$0.38). <Term id="muse-ember-11">Muse Ember 1.1 max</Term> closed 4/4 (8/8 PASS) faster and cheaper than all peers (15.1–36.9m, ≈$0.90 total; L4 <code>free</code> 85.9 / <code>bal</code> 80.6, L5 <code>bal</code> 77.3 in 29.0m / $0.26, L5 <code>free</code> 73.3 in 36.9m / $0.38). <Term id="hy41-flash">Hy4.1 Flash</Term> costs $0.14–$0.35 (above Muse Ember on identical cells), leaves 1–5 critical risks, and failed L5 <code>free</code> (fixed in <code>dd-flow-cli</code>).
                      </>
                    ) : (
                      <>
                        <code>sota-v23</code> взял <strong>91.1 3J</strong> в <code>risk-audit:v2</code> (<strong>5/25</strong> рисков, <strong>0 crit</strong>). В 3D-матрице <Term id="helium">Helium XHigh</Term> обошёл <code>Hydrogen XHigh</code> (+0.44 3J, −36.9% total), а в повторе <code>r2</code> подтвердил преимущество на L3 (90.2 vs 88.5 bal, 91.5 vs 89.3 free) и L4 (87.9 vs 85.8). На L4 v2.1 <Term id="gpt-61-terra">Terra 6.1 xhigh</Term> <code>bal@2.4</code> взяла <strong>88.0 3J</strong> (<code>YYY</code>, 0 crit, $1.19 — #1 single-model balanced) и закрыла 4/4 PASS после фикса HITL-дефолтов (L5 <code>bal@2.4</code> r2: <strong>80.5</strong>, <code>YNY</code>, 11/24, 55.0м, $3.07; <code>free</code>: 78.1, 12.36M tok — мин. объём L5, $1.78). <Term id="gpt-6-luna">Luna 6 max</Term> закрыла 4/4 (≈$2.24 суммарно; L4 84.1/80.0, L5 79.8/79.2 <code>YNN</code> за ~139м). На новом <Term id="l5">L5</Term> (webhooks/outbox) <Term id="subq-savant-15">SubQ Savant 1.5 max</Term> закрыла 4/4 (8/8 PASS, 0 сбоев и ретраев, ≈$6.43 суммарно) и вышла на <strong>#1 в L5 v2</strong> в <code>bal@2.4</code>: <strong>85.1</strong> (8/24, 1 crit: <code>SSRF-02</code>, 204.8м, 140.02M tok, $2.71; <code>free</code> 80.0, L4 86.5/84.9 без crit даже на free). <Term id="kimi-k32-flash">Kimi K3.2 Flash max</Term> закрыла 4/4 (8/8 PASS): L5 <code>bal@2.4</code> <strong>82.3</strong> (#4 на L5 / #3 среди <code>balanced</code> / #2 среди <code>bal@2.4</code>, 9/24, 1 crit, 0 ремонтов, 209.5м / ≈$5.45) и <code>free@1.0</code> <strong>80.7</strong> (12/24, 3 crit, 156.4м / ≈$4.41*; L4: 85.3–86.8), <Term id="deepseek-v41-flash">DeepSeek v4.1 Flash max</Term> (<code>rev 1214</code>, <code>bal@2.4</code>) дал <strong>81.6</strong> (≈$1.08 — паритет с <code>codex-sol-terra@v2.4</code> за ≈$9.89), а на L4 <strong>87.5</strong> (3/3 Ess, ≈$0.38). <Term id="muse-ember-11">Muse Ember 1.1 max</Term> закрыла 4/4 (8/8 PASS) быстрее и дешевле всех (15.1–36.9м, ≈$0.90 суммарно; L4 <code>free</code> 85.9 / <code>bal</code> 80.6, L5 <code>bal</code> 77.3 за 29.0м / $0.26, L5 <code>free</code> 73.3 за 36.9м / $0.38). <Term id="hy41-flash">Hy4.1 Flash</Term> стоит $0.14–$0.35 (дороже Muse Ember на тех же ячейках), но оставляет 1–5 critical и упал на L5 <code>free</code> (фикс <code>conflict-resolver</code> внесён в <code>dd-flow-cli</code>).
                      </>
                    )}
                  </div>
                </div>
                <div className="ev-card ev-card-sm">
                  <div style={{ fontWeight: 700, marginBottom: 4 }}>
                    {isEn ? 'Remaining rough edges' : 'Где ещё остались шероховатости'}
                  </div>
                  <div style={{ fontSize: 12.5 }}>
                    {isEn ? (
                      <>
                        The only active 7/8 on L4 was a Vitest timeout (5426ms) in <code>sol-terra@free</code>. In <code>luna-only@balanced v2</code> repairs dropped from 5 to 1 (85.5 Claude), yet the smaller model broke the <code>409</code> non-goal.
                      </>
                    ) : (
                      <>
                        Единственный активный 7/8 на L4 — таймаут Vitest (5426ms) в <code>sol-terra@free</code>. А в{' '}
                        <code>luna-only@balanced v2</code> ремонты упали с 5 до 1 (85.5 Claude), но слабая модель нарушила non-goal с <code>409</code>.
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="ev-card ev-stack">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn ? (
                    <>Score spread <Term id="whisker">Min–Max Whisker</Term></>
                  ) : (
                    <>Разброс оценок <Term id="whisker">Min–Max Whisker</Term></>
                  )}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn
                    ? 'Hover (tap on mobile) any row for exact judge scores.'
                    : 'Наведите (на телефоне — нажмите) на любую строку для точных оценок.'}
                </p>
              </div>
              {rows.length > 0 && (
                <div className="ev-scroll-x">
                  {(() => {
                    const list = [...rows].sort((a, b) => (getScore(b) ?? -1) - (getScore(a) ?? -1))
                    const allScores = list.flatMap((r) => [r.c, r.g, r.a].filter(isNum))
                    const minX = allScores.length ? Math.min(58, Math.floor(Math.min(...allScores) / 5) * 5) : 58
                    const spanX = Math.max(10, 100 - minX)
                    const xTicks = [45, 50, 60, 70, 80, 90, 100].filter((t) => t >= minX)
                    const w = 700
                    const h = list.length * 28 + 38
                    const ml = 268
                    const mr = 48
                    const mt = 10
                    const sx = (v: number) => ml + ((Math.max(minX, v) - minX) / spanX) * (w - ml - mr)
                    return (
                      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 500, height: 'auto' }}>
                        {xTicks.map((t) => (
                          <g key={t}>
                            <line x1={sx(t)} y1={mt} x2={sx(t)} y2={h - 22} stroke="var(--ev-border)" strokeDasharray="3,3" />
                            <text x={sx(t)} y={h - 6} textAnchor="middle" fill="var(--ev-muted)" fontSize="11">{t}</text>
                          </g>
                        ))}
                        {list.map((r, i) => {
                          const cy = mt + i * 28 + 14
                          const vals = [r.c, r.g, r.a].filter(isNum)
                          const sc = getScore(r)
                          return (
                            <g key={r.k} className="ev-svg-hover" {...makeTipHandlers(`[${r.ctier}] ${r.l}`, rowTipLines(r))}>
                              <rect x={0} y={cy - 12} width={w} height={24} fill="transparent" />
                              <text x={ml - 8} y={cy + 4} textAnchor="end" fill="var(--ev-fg)" fontSize="11">
                                [{r.ctier}] {r.l}{r.arch ? (isEn ? ' [Arch]' : ' [Арх]') : ''}
                              </text>
                              {vals.length > 1 && (
                                <line
                                  x1={sx(Math.min(...vals))}
                                  y1={cy}
                                  x2={sx(Math.max(...vals))}
                                  y2={cy}
                                  stroke="var(--ev-muted)"
                                  strokeWidth="2.4"
                                  opacity="0.5"
                                />
                              )}
                              {isNum(r.c) && <circle cx={sx(r.c)} cy={cy} r="4" fill="var(--ev-chart-1)" />}
                              {isNum(r.g) && <circle cx={sx(r.g)} cy={cy} r="4" fill="var(--ev-chart-2)" />}
                              {isNum(r.a) && <circle cx={sx(r.a)} cy={cy} r="4" fill="var(--ev-chart-3)" />}
                              {isNum(sc) && (
                                <>
                                  <polygon
                                    points={`${sx(sc)},${cy - 5.5} ${sx(sc) + 5.5},${cy} ${sx(sc)},${cy + 5.5} ${sx(sc) - 5.5},${cy}`}
                                    fill="var(--ev-primary)"
                                  />
                                  <text x={w - mr + 8} y={cy + 4} fill="var(--ev-fg)" fontSize="11" fontWeight="700">
                                    {sc.toFixed(1)}
                                  </text>
                                </>
                              )}
                            </g>
                          )
                        })}
                      </svg>
                    )
                  })()}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Resources */}
      {tab === 'resources' && (
        <div className="ev-stack">
          {flowsTriptychSrc && (
            <div className="ev-hero-visual">
              <img
                src={flowsTriptychSrc}
                alt={
                  isEn
                    ? 'Comparison of sdlc-deep, sdlc-free, and sdlc-balanced DAGs'
                    : 'Сравнение графов sdlc-deep, sdlc-free и sdlc-balanced'
                }
                className="ev-hero-img"
              />
            </div>
          )}

          {/* Stage durations */}
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn ? (
                    <>
                      1. Time by stage (<code>specify</code> / <code>plan</code> / <code>plan-review</code> / <code>code</code>)
                    </>
                  ) : (
                    <>
                      1. Время по стадиям (<code>specify</code> / <code>plan</code> / <code>plan-review</code> / <code>code</code>)
                    </>
                  )}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn
                    ? 'Cumulative worker minutes per stage (on parallel waves, stacked segments exceed the wall-clock label on the right).'
                    : 'Суммарное время воркеров на каждой стадии в минутах (на параллельных волнах сумма сегментов больше wall-clock времени у метки справа).'}
                </p>
              </div>
              <div className="ev-row" style={{ fontSize: 11.5 }}>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-1)', borderRadius: 2, marginRight: 4 }} />specify</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-4)', borderRadius: 2, marginRight: 4 }} />plan</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-5)', borderRadius: 2, marginRight: 4 }} />plan-review</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-2)', borderRadius: 2, marginRight: 4 }} />code</span>
              </div>
            </div>
            <div className="ev-scroll-x">
              {(() => {
                const list = [...rows].sort((a, b) => a.dur - b.dur)
                if (!list.length) return null
                const rowSegTotalMin = (r: EvalRunRow) =>
                  r.sd ? (r.sd.specify + r.sd.plan + r.sd.planReview + r.sd.code) / 60 : r.dur / 60
                const w = 960
                const h = list.length * 28 + 38
                const ml = 268
                const mr = 86
                const mt = 10
                const maxM = Math.max(30, Math.ceil(Math.max(...list.map((r) => Math.max(r.dur / 60, rowSegTotalMin(r)))) / 15) * 15)
                const pw = w - ml - mr
                const sx = (m: number) => ml + (m / maxM) * pw
                const sw = (m: number) => (m / maxM) * pw
                return (
                  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 640, height: 'auto' }}>
                    {Array.from({ length: Math.floor(maxM / 30) + 1 }, (_, i) => i * 30).map((t) => (
                      <g key={t}>
                        <line x1={sx(t)} y1={mt} x2={sx(t)} y2={h - 22} stroke="var(--ev-border)" strokeDasharray="3,3" />
                        <text x={sx(t)} y={h - 6} textAnchor="middle" fill="var(--ev-muted)" fontSize="11">{t}{minUnit}</text>
                      </g>
                    ))}
                    {list.map((r, i) => {
                      const y = mt + i * 28 + 5
                      let cx = ml
                      const segs = r.sd
                        ? [
                            [r.sd.specify / 60, 'var(--ev-chart-1)'],
                            [r.sd.plan / 60, 'var(--ev-chart-4)'],
                            [r.sd.planReview / 60, 'var(--ev-chart-5)'],
                            [r.sd.code / 60, 'var(--ev-chart-2)'],
                          ]
                        : [[r.dur / 60, 'var(--ev-muted)']]
                      const lines = r.sd
                        ? [
                            `${isEn ? 'Total' : 'Всего'}: ${fmtDur(r.dur)} (${r.mpw} ${isEn ? 'min/work' : 'мин/work'})`,
                            `Specify ${(r.sd.specify / 60).toFixed(1)}${minUnit} · Plan ${(r.sd.plan / 60).toFixed(1)}${minUnit}`,
                            `Review ${(r.sd.planReview / 60).toFixed(1)}${minUnit} · Code ${(r.sd.code / 60).toFixed(1)}${minUnit}`,
                          ]
                        : [`${isEn ? 'Total' : 'Всего'}: ${fmtDur(r.dur)} (${r.w} works)`]
                      return (
                        <g key={r.k} className="ev-svg-hover" {...makeTipHandlers(`[${r.ctier}] ${r.l}`, lines)}>
                          <text x={ml - 8} y={y + 13} textAnchor="end" fill="var(--ev-fg)" fontSize="11">
                            [{r.ctier}] {r.l}{r.arch ? (isEn ? ' [Arch]' : ' [Арх]') : ''}
                          </text>
                          {segs.map(([m, col], si) => {
                            const bw = Math.max(1.5, sw(m as number))
                            const x0 = cx
                            cx += bw
                            return <rect key={si} x={x0} y={y} width={bw} height={17} rx={2} fill={col as string} opacity={r.sd ? 0.92 : 0.45} />
                          })}
                          <text x={cx + 6} y={y + 13} fill="var(--ev-fg)" fontSize="11" fontWeight="600">{fmtDur(r.dur)}</text>
                        </g>
                      )
                    })}
                  </svg>
                )
              })()}
            </div>
          </section>

          {/* Tokens & Workers */}
          <div className="ev-grid-2">
            <section className="ev-card ev-stack">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn ? (
                    <>2. Normalized tokens (<Term id="uncached-input">Uncached</Term> / Output / <Term id="cache-hit">Cache</Term>)</>
                  ) : (
                    <>2. Нормализованные токены (<Term id="uncached-input">Uncached</Term> / Output / <Term id="cache-hit">Cache</Term>)</>
                  )}
                </h2>
              </div>
              <div className="ev-row" style={{ fontSize: 11.5 }}>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-1)', borderRadius: 2, marginRight: 4 }} />Codex</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-3)', borderRadius: 2, marginRight: 4 }} />Agy</span>
                <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--ev-chart-4)', borderRadius: 2, marginRight: 4 }} />OpenCode</span>
              </div>
              <div className="ev-row">
                {(
                  [
                    ['uncached', 'Uncached In (K)'],
                    ['output', 'Output (K)'],
                    ['cachePct', 'Cache Hit (%)'],
                    ['efficiency', isEn ? 'Score / 1M Unc' : 'Балл / 1M Unc'],
                  ] as Array<[EvalTokMode, string]>
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    className={`ev-pill ev-pill-compact ${tokMode === m ? 'active' : ''}`}
                    onClick={() => setTokMode(m)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <div className="ev-scroll-x">
                {(() => {
                  const valFn = (r: EvalRunRow): number | null => {
                    if (tokMode === 'uncached') return isNum(r.unc) ? r.unc / 1000 : null
                    if (tokMode === 'output') return isNum(r.out) ? r.out / 1000 : null
                    if (tokMode === 'cachePct') return isNum(r.chp) ? r.chp : null
                    const sc = getScore(r)
                    return isNum(r.unc) && r.unc > 0 && isNum(sc) ? sc / (r.unc / 1e6) : null
                  }
                  const list = rows.filter((r) => isNum(valFn(r))).sort((a, b) => (valFn(b) ?? 0) - (valFn(a) ?? 0))
                  if (!list.length) {
                    return (
                      <div style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
                        {isEn ? 'No token measurements in this slice.' : 'Нет замеров токенов в выборке.'}
                      </div>
                    )
                  }
                  const maxV = (tokMode === 'cachePct' ? 100 : Math.ceil(Math.max(...list.map((r) => valFn(r) ?? 0)) * 1.12)) || 1
                  const w = 610
                  const h = list.length * 26 + 24
                  const ml = 268
                  const mr = 75
                  const sw = (v: number) => (v / maxV) * (w - ml - mr)
                  return (
                    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 460, height: 'auto' }}>
                      {list.map((r, i) => {
                        const y = 8 + i * 26
                        const v = valFn(r) ?? 0
                        const lblV = tokMode === 'cachePct' ? `${v.toFixed(1)}%` : tokMode === 'efficiency' ? `${v.toFixed(1)}` : `${Math.round(v)}k`
                        return (
                          <g key={r.k} className="ev-svg-hover" {...makeTipHandlers(`[${r.ctier}] ${r.l}`, rowTipLines(r))}>
                            <text x={ml - 8} y={y + 12} textAnchor="end" fill="var(--ev-fg)" fontSize="11">
                              [{r.ctier}] {r.l}{r.arch ? (isEn ? ' [Arch]' : ' [Арх]') : ''}
                            </text>
                            <rect
                              x={ml}
                              y={y}
                              width={Math.max(3, sw(v))}
                              height={15}
                              rx={3}
                              fill={harnessColor(r.h)}
                              opacity={0.88}
                            />
                            <text x={ml + Math.max(3, sw(v)) + 6} y={y + 12} fill="var(--ev-fg)" fontSize="11" fontWeight="600">
                              {lblV}{r.um !== 'official' && !/^measured-(\d+)\/\1$/.test(r.um) && tokMode !== 'cachePct' ? '*' : ''}
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  )
                })()}
              </div>
            </section>

            <section className="ev-card ev-stack">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  3. {isEn ? 'Orchestration' : 'Оркестрация'} (<Term id="works">Works</Term> / <Term id="repairs">Repairs</Term>)
                </h2>
              </div>
              <div className="ev-scroll-x">
                {(() => {
                  const list = [...rows].sort((a, b) => b.w - a.w)
                  if (!list.length) return null
                  const maxW = Math.max(...list.map((r) => r.w)) + 4
                  const w = 610
                  const h = list.length * 26 + 24
                  const ml = 268
                  const mr = 95
                  const sw = (v: number) => (v / maxW) * (w - ml - mr)
                  return (
                    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 460, height: 'auto' }}>
                      {list.map((r, i) => {
                        const y = 8 + i * 26
                        const col = r.fl === 'sdlc-deep' ? 'var(--ev-chart-5)' : r.fl === 'sdlc-balanced' ? 'var(--ev-chart-3)' : 'var(--ev-chart-2)'
                        return (
                          <g key={r.k} className="ev-svg-hover" {...makeTipHandlers(`[${r.ctier}] ${r.l}`, rowTipLines(r))}>
                            <text x={ml - 8} y={y + 12} textAnchor="end" fill="var(--ev-fg)" fontSize="11">
                              [{r.ctier}] {r.l}{r.arch ? (isEn ? ' [Arch]' : ' [Арх]') : ''}
                            </text>
                            <rect x={ml} y={y} width={Math.max(4, sw(r.w))} height={15} rx={3} fill={col} opacity={0.88} />
                            <text x={ml + Math.max(4, sw(r.w)) + 6} y={y + 12} fill="var(--ev-fg)" fontSize="11">
                              {r.w}w · {r.rep}r ({r.mpw}{minUnit}/w)
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  )
                })()}
              </div>
            </section>
          </div>

          {/* Pareto Scatter */}
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  4. <Term id="pareto">{isEn ? 'Pareto Chart' : 'График Парето'}</Term>: {isEn ? 'Quality vs Cost/Time' : 'Качество vs Затраты'}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn ? (
                    <>Squares = <code>sdlc-deep</code>, diamonds = <code>sdlc-balanced</code>, circles = <code>sdlc-free</code>. Higher and further left is better.</>
                  ) : (
                    <>Квадраты = <code>sdlc-deep</code>, ромбы = <code>sdlc-balanced</code>, круги = <code>sdlc-free</code>. Чем левее и выше — тем эффективнее.</>
                  )}
                </p>
              </div>
              <div className="ev-row">
                {(
                  [
                    ['dur', isEn ? 'Time (m)' : 'Время (м)'],
                    ['uncached', 'Uncached In (M)'],
                    ['output', 'Output (K)'],
                    ['works', isEn ? 'Works (cnt)' : 'Works (шт)'],
                  ] as Array<[EvalParetoX, string]>
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    className={`ev-pill ev-pill-compact ${px === m ? 'active' : ''}`}
                    onClick={() => setPx(m)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <div className="ev-scroll-x">
              {(() => {
                const xFn = (r: EvalRunRow): number | null =>
                  px === 'dur' ? r.dur / 60 : px === 'uncached' ? (isNum(r.unc) ? r.unc / 1e6 : null) : px === 'output' ? (isNum(r.out) ? r.out / 1000 : null) : r.w
                const pts = rows.filter((r) => isNum(xFn(r)) && isNum(getScore(r)))
                if (!pts.length) {
                  return (
                    <div style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
                      {isEn ? 'No data points for the selected axis.' : 'Нет точек для выбранной оси.'}
                    </div>
                  )
                }
                const maxX = Math.max(...pts.map((r) => xFn(r) ?? 0)) * 1.12 || 1
                const minY = Math.min(58, Math.floor(Math.min(...pts.map((r) => getScore(r) ?? 80)) / 5) * 5)
                const w = 860
                const h = 340
                const ml = 50
                const mr = 24
                const mt = 18
                const mb = 42
                const pw = w - ml - mr
                const ph = h - mt - mb
                const sx = (v: number) => ml + (v / maxX) * pw
                const sy = (v: number) => mt + ph - ((Math.max(minY, v) - minY) / (100 - minY)) * ph
                return (
                  <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 560, height: 'auto' }}>
                    {[60, 70, 80, 90, 100]
                      .filter((y) => y >= minY)
                      .map((y) => (
                        <g key={y}>
                          <line x1={ml} y1={sy(y)} x2={w - mr} y2={sy(y)} stroke="var(--ev-border)" strokeDasharray="3,3" />
                          <text x={ml - 8} y={sy(y) + 4} textAnchor="end" fill="var(--ev-muted)" fontSize="11">{y}</text>
                        </g>
                      ))}
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const vx = (maxX / 5) * i
                      return (
                        <g key={i}>
                          <line x1={sx(vx)} y1={mt} x2={sx(vx)} y2={h - mb} stroke="var(--ev-border)" strokeDasharray="3,3" />
                          <text x={sx(vx)} y={h - 20} textAnchor="middle" fill="var(--ev-muted)" fontSize="11">
                            {px === 'uncached' ? vx.toFixed(1) : Math.round(vx)}
                          </text>
                        </g>
                      )
                    })}
                    {pts.map((r) => {
                      const cx = sx(xFn(r) ?? 0)
                      const cy = sy(getScore(r) ?? 0)
                      const col = harnessColor(r.h)
                      const yv = getScore(r) ?? 0
                      const flipLeft = cx > w - mr - 125
                      return (
                        <g key={r.k} className="ev-svg-hover" {...makeTipHandlers(`[${r.ctier}] ${r.l}`, rowTipLines(r))}>
                          <circle cx={cx} cy={cy} r={12} fill="transparent" />
                          {r.fl === 'sdlc-deep' ? (
                            <rect x={cx - 5.5} y={cy - 5.5} width={11} height={11} rx={2} fill={col} stroke={isAuditScheme(r.scheme) ? 'var(--ev-fg)' : 'var(--ev-card)'} strokeWidth={isAuditScheme(r.scheme) ? 2 : 1.5} />
                          ) : r.fl === 'sdlc-balanced' ? (
                            <polygon points={`${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}`} fill={col} stroke={isAuditScheme(r.scheme) ? 'var(--ev-fg)' : 'var(--ev-card)'} strokeWidth={isAuditScheme(r.scheme) ? 2 : 1.5} />
                          ) : (
                            <circle cx={cx} cy={cy} r={6} fill={col} stroke={isAuditScheme(r.scheme) ? 'var(--ev-fg)' : 'var(--ev-card)'} strokeWidth={isAuditScheme(r.scheme) ? 2 : 1.5} />
                          )}
                          {(yv >= 92 || yv <= 75) && (
                            <text
                              x={flipLeft ? cx - 9 : cx + 9}
                              y={cy + 4}
                              textAnchor={flipLeft ? 'end' : 'start'}
                              fill="var(--ev-fg)"
                              fontSize="11"
                            >
                              {shortProfileId(r.pr)}@{r.fl.replace('sdlc-', '')}
                            </text>
                          )}
                        </g>
                      )
                    })}
                    <text x={w - mr} y={mt + 12} textAnchor="end" fill="var(--ev-muted)" fontSize="11">
                      {isEn
                        ? '■ deep · ◆ balanced · ● free · Blue = Codex · Green = Agy · Orange = OpenCode · Dark stroke = risk-audit'
                        : '■ deep · ◆ balanced · ● free · Синий = Codex · Зелёный = Agy · Оранжевый = OpenCode · Контрастный контур = risk-audit'}
                    </text>
                  </svg>
                )
              })()}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Aspects & Compare */}
      {tab === 'aspects' && (
        <div className="ev-stack">
          <section className="ev-card ev-stack">
            <div className="ev-between">
              <div>
                <h2 style={{ fontSize: 15.5 }}>
                  {isEn
                    ? '1. Heatmap of 20 quality criteria (Specify · Plan · Code)'
                    : '1. Тепловая карта 20 критериев качества (Specify · Plan · Code)'}
                </h2>
                <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                  {isEn
                    ? `Available for ${rows.filter((r) => r.rb).length} of ${rows.length} filtered cells.${schemeFilter === 'all' && auditTotalCount > 0 && directCount > 0 ? ' Group columns average direct and risk-audit schemes (v1/v2/v2.1).' : ''}`
                    : `Доступна для ${rows.filter((r) => r.rb).length} из ${rows.length} отфильтрованных ячеек.${schemeFilter === 'all' && auditTotalCount > 0 && directCount > 0 ? ' В сводных группах усреднены direct и линейки risk-audit (v1/v2/v2.1).' : ''}`}
                </p>
              </div>
              <div className="ev-row">
                {(
                  [
                    ['cells', isEn ? 'By cell' : 'По ячейкам'],
                    ['ctier', isEn ? 'By L2–L5' : 'По L2–L5'],
                    ['vendor', isEn ? 'By harness' : 'По упряжкам'],
                    ['flow', 'Deep/Free/Bal'],
                    ['profile', isEn ? 'By model' : 'По моделям'],
                  ] as Array<[EvalAspectGroup, string]>
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    className={`ev-pill ev-pill-compact ${agroup === k ? 'active' : ''}`}
                    onClick={() => setAgroup(k)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
            <div className="ev-scroll-x">
              {(() => {
                const rich = rows.filter((r) => r.rb)
                if (!rich.length) {
                  return (
                    <div style={{ fontSize: 12, color: 'var(--ev-muted)' }}>
                      {isEn ? 'No detailed rubric available for the selected cells.' : 'Нет детальной рубрики для выбранных ячеек.'}
                    </div>
                  )
                }
                let cols: Array<{ key: string; name: string; full: string; vals: Record<string, number | null> }> = []
                if (agroup === 'cells') {
                  cols = [...rich]
                    .sort((a, b) => (getScore(b) ?? -1) - (getScore(a) ?? -1))
                    .map((r) => ({
                      key: r.k,
                      name: `${r.ctier}:${shortProfileId(r.pr)}@${r.fl.replace('sdlc-', '')}`,
                      full: `[${r.ctier}] ${r.l}`,
                      vals: r.rb || {},
                    }))
                } else if (agroup === 'ctier') {
                  (['L2', 'L3', 'L4', 'L5'] as const).forEach((t) => {
                    const sub = rich.filter((r) => r.ctier === t)
                    if (!sub.length) return
                    const vals: Record<string, number | null> = {}
                    EVAL_DATA.rubricMeta.forEach((m) => (vals[m.id] = safeMean(sub.map((x) => x.rb?.[m.id]))))
                    cols.push({ key: t, name: `${t} (${sub.length})`, full: `${t} (${sub.length})`, vals })
                  })
                } else if (agroup === 'vendor') {
                  (['codex', 'agy', 'opencode'] as const).forEach((h) => {
                    const sub = rich.filter((r) => r.h === h)
                    if (!sub.length) return
                    const vals: Record<string, number | null> = {}
                    EVAL_DATA.rubricMeta.forEach((m) => (vals[m.id] = safeMean(sub.map((x) => x.rb?.[m.id]))))
                    cols.push({ key: h, name: `${h} (${sub.length})`, full: h.toUpperCase(), vals })
                  })
                } else if (agroup === 'flow') {
                  (['sdlc-deep', 'sdlc-balanced', 'sdlc-free'] as const).forEach((fl) => {
                    const sub = rich.filter((r) => r.fl === fl)
                    if (!sub.length) return
                    const vals: Record<string, number | null> = {}
                    EVAL_DATA.rubricMeta.forEach((m) => (vals[m.id] = safeMean(sub.map((x) => x.rb?.[m.id]))))
                    cols.push({ key: fl, name: `${fl} (${sub.length})`, full: fl, vals })
                  })
                } else {
                  ;[...new Set(rich.map((r) => r.pr))].forEach((pr) => {
                    const sub = rich.filter((r) => r.pr === pr)
                    const vals: Record<string, number | null> = {}
                    EVAL_DATA.rubricMeta.forEach((m) => (vals[m.id] = safeMean(sub.map((x) => x.rb?.[m.id]))))
                    cols.push({ key: pr, name: shortProfileId(pr), full: pr, vals })
                  })
                }
                const clsOf = (v: number | null | undefined) =>
                  !isNum(v) ? 'ev-soft-muted' : v >= 9.3 ? 'ev-soft-success' : v >= 8.5 ? 'ev-soft-primary' : v >= 7.0 ? 'ev-soft-warning' : 'ev-soft-error'
                return (
                  <table className="ev-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Stage · Criterion' : 'Стадия · Критерий'}</th>
                        {cols.map((c) => (
                          <th key={c.key} style={{ textAlign: 'center' }}>{c.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {EVAL_DATA.rubricMeta.map((m) => {
                        const lbl = getRubricLabel(m.id, m.label, locale)
                        return (
                          <tr key={m.id}>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              <span style={{ color: 'var(--ev-muted)' }}>{m.st}</span> · <strong>{lbl}</strong>
                            </td>
                            {cols.map((c) => {
                              const v = c.vals[m.id]
                              return (
                                <td key={c.key} style={{ textAlign: 'center' }}>
                                  <span
                                    className={`ev-badge ev-tabular ${clsOf(v)}`}
                                    {...makeTipHandlers(c.full, [`${m.st} · ${lbl}: ${isNum(v) ? v.toFixed(2) : 'n/a'} / 10`])}
                                  >
                                    {isNum(v) ? v.toFixed(1) : '—'}
                                  </span>
                                </td>
                              )
                            })}
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                )
              })()}
            </div>
          </section>

          {/* Domain traps */}
          <section className="ev-card ev-stack">
            <div>
              <h2 style={{ fontSize: 15.5 }}>
                {isEn ? (
                  <>2. Domain traps: <Term id="40p01">40P01</Term>, <code>?next=</code>, 390px &amp; <Term id="mbb-v3">MBB</Term> / <Term id="yagni">YAGNI</Term></>
                ) : (
                  <>2. Доменные ловушки: <Term id="40p01">40P01</Term>, <code>?next=</code>, 390px и <Term id="mbb-v3">MBB</Term> / <Term id="yagni">YAGNI</Term></>
                )}
              </h2>
            </div>
            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Tier · Profile @ Flow' : 'Уровень · Профиль @ Флоу'}</th>
                    {EVAL_DATA.domainLabels.map((d) => (
                      <th key={d.id} style={{ textAlign: 'center' }}>{getDomainLabel(d.id, d.label, locale)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedRows
                    .filter((r) => r.tg)
                    .map((r) => (
                      <tr key={r.k}>
                        <td style={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
                          [{r.ctier}] {r.l}
                        </td>
                        {EVAL_DATA.domainLabels.map((d) => {
                          const n = r.tg?.[d.id] ?? 0
                          const dLbl = getDomainLabel(d.id, d.label, locale)
                          const cls = n === 0 ? 'ev-soft-success' : n <= 2 ? 'ev-soft-primary' : n <= 5 ? 'ev-soft-warning' : 'ev-soft-error'
                          return (
                            <td key={d.id} style={{ textAlign: 'center' }}>
                              <span
                                className={`ev-badge ev-tabular ${cls}`}
                                {...makeTipHandlers(`[${r.ctier}] ${r.l}`, [
                                  isEn ? `${dLbl}: ${n} mentions in findings` : `${dLbl}: ${n} упоминаний в замечаниях`,
                                ])}
                              >
                                {n}
                              </span>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Side-by-side comparison */}
          <section className="ev-card ev-stack">
            <div>
              <h2 style={{ fontSize: 15.5 }}>
                {isEn ? '3. Side-by-side comparison of 2–3 selected cells' : '3. Сравнение 2–3 выбранных ячеек рядом'}
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--ev-muted)' }}>
                {isEn
                  ? 'Pick checkboxes in the leaderboard table on tab 1. The selection stays in the URL so you can share it.'
                  : 'Чекбоксы выбираются в таблице лидерборда во вкладке 1. Выбор сохраняется в URL для пересылки.'}
              </p>
            </div>
            {(() => {
              const sel = compareKeys
                .map((k) => EVAL_DATA.canonical.find((r) => r.k === k))
                .filter((x): x is EvalRunRow => Boolean(x))
              if (sel.length === 0) {
                return (
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12.5, color: 'var(--ev-muted)' }}>
                    {isEn
                      ? 'No cells selected for comparison. Check 2–3 boxes in the leaderboard table on tab 1.'
                      : 'Ячейки для сравнения не выбраны. Отметьте 2–3 чекбокса в таблице лидерборда во вкладке 1.'}
                  </div>
                )
              }
              const colors = ['var(--ev-chart-1)', 'var(--ev-chart-3)', 'var(--ev-chart-4)']
              return (
                <div className="ev-scroll-x">
                  <table className="ev-table">
                    <thead>
                      <tr>
                        <th>{isEn ? 'Metric' : 'Метрика'}</th>
                        {sel.map((r, i) => (
                          <th key={r.k} style={{ color: colors[i] }}>[{r.ctier}] {r.l}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>{isEn ? 'Case / Tier' : 'Кейс / Уровень'}</td>{sel.map((r) => <td key={r.k}>{r.ctier} ({r.caseId})</td>)}</tr>
                      <tr><td>{isEn ? 'Judging scheme' : 'Схема судейства'}</td>{sel.map((r) => <td key={r.k}><code>{r.scheme}</code>{r.flowVer ? ` · v${r.flowVer}` : ''}</td>)}</tr>
                      <tr><td>Risk Audit</td>{sel.map((r) => <td key={r.k}>{r.audit ? `${shortScheme(r.scheme)}: ${r.audit.trig}/${r.audit.total} (${r.audit.crit}c/${r.audit.mat}m/${r.audit.strong}s, disp ${r.audit.disputes})` : '—'}</td>)}</tr>
                      <tr><td>{isEn ? 'Score (active judge)' : 'Балл (текущий судья)'}</td>{sel.map((r) => <td key={r.k} className="ev-tabular" style={{ fontWeight: 700 }}>{getScore(r)?.toFixed(1) ?? r.c}</td>)}</tr>
                      <tr><td>Claude / Codex / Agy</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{isNum(r.g) && isNum(r.a) ? `${r.c} / ${r.g} / ${r.a}` : `${r.c} (1J)`}</td>)}</tr>
                      <tr><td>{isEn ? 'Checks' : 'Чеки'}</td>{sel.map((r) => <td key={r.k}>{fmtChk(r)}</td>)}</tr>
                      <tr><td>{isEn ? 'Time' : 'Время'}</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{fmtDur(r.dur)}</td>)}</tr>
                      <tr><td>Uncached Input</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{fmtK(r.unc)}{r.um !== 'official' && !/^measured-(\d+)\/\1$/.test(r.um) && isNum(r.unc) ? '*' : ''}</td>)}</tr>
                      <tr><td>Output (Cache%)</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{fmtK(r.out)}{r.um !== 'official' && !/^measured-(\d+)\/\1$/.test(r.um) && isNum(r.out) ? '*' : ''} ({isNum(r.chp) ? `${r.chp}%` : 'n/a'})</td>)}</tr>
                      <tr><td>{isEn ? 'API eq. ($)' : 'API экв. ($)'}</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{fmtCost(r.costApi)}</td>)}</tr>
                      <tr><td>Works / Repairs</td>{sel.map((r) => <td key={r.k} className="ev-tabular">{r.w} / {r.rep}</td>)}</tr>
                    </tbody>
                  </table>
                </div>
              )
            })()}
          </section>
        </div>
      )}

      {/* TAB 4: Cards & Ladder */}
      {tab === 'cards' && (
        <div className="ev-stack">
          <div className="ev-card ev-card-sm ev-between" style={{ alignItems: 'center' }}>
            <strong style={{ fontSize: 13 }}>
              {isEn ? `Detailed cards (${sortedRows.length} cells)` : `Подробные карточки (${sortedRows.length} ячеек)`}
            </strong>
            <div className="ev-row">
              <button
                type="button"
                className="ev-pill ev-pill-compact"
                onClick={() => setOpenCards(Object.fromEntries(sortedRows.map((r) => [r.k, true])))}
              >
                {isEn ? 'Expand all' : 'Развернуть все'}
              </button>
              <button
                type="button"
                className="ev-pill ev-pill-compact"
                onClick={() => setOpenCards({})}
              >
                {isEn ? 'Collapse all' : 'Свернуть все'}
              </button>
            </div>
          </div>

          {sortedRows.map((r) => (
            <details
              key={r.k}
              className="ev-card ev-card-sm ev-details"
              open={Boolean(openCards[r.k])}
              onToggle={(e) => {
                const isOpen = (e.currentTarget as HTMLDetailsElement).open
                setOpenCards((prev) => ({ ...prev, [r.k]: isOpen }))
              }}
            >
              <summary className="ev-between" style={{ alignItems: 'center' }}>
                <div className="ev-row" style={{ gap: 6 }}>
                  <span className="ev-chevron">▶</span>
                  <span className={`ev-badge ${tierBadgeCls(r.ctier)}`}>
                    {r.ctier}
                  </span>
                  {r.arch && <span className="ev-badge ev-soft-error">{isEn ? 'Arch' : 'Архив'}</span>}
                  {isAuditScheme(r.scheme) && (
                    <span className={`ev-badge ${schemeBadgeCls(r.scheme)}`}>
                      {shortScheme(r.scheme)}{r.audit ? ` · ${r.audit.trig}/${r.audit.total}` : ''}
                    </span>
                  )}
                  {r.flowVer && <span className="ev-badge ev-soft-muted">v{r.flowVer}</span>}
                  <strong style={{ fontSize: 13 }}>{r.l}</strong>
                  <span className={`ev-badge ${isRowPass(r) ? 'ev-soft-success' : 'ev-soft-error'}`}>{fmtChk(r)}</span>
                </div>
                <div className="ev-row ev-tabular" style={{ fontSize: 12 }}>
                  <span>
                    {isNum(r.g) && isNum(r.a) ? `3J: ${r.cons.toFixed(1)} (${r.c}/${r.g}/${r.a})` : `Claude: ${r.c.toFixed(1)}`}
                  </span>
                  <span>· {fmtDur(r.dur)}</span>
                  <span>· {fmtK(r.unc)}{r.um !== 'official' && !/^measured-(\d+)\/\1$/.test(r.um) && isNum(r.unc) ? '*' : ''} unc</span>
                  {isNum(r.costApi) && <span>· ≈{fmtCost(r.costApi)}</span>}
                </div>
              </summary>
              <div className="ev-stack" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ev-border)', fontSize: 12.5 }}>
                <p style={{ margin: 0 }}>{getRunNote(r, locale)}</p>
                <div className="ev-grid-4">
                  <div className="ev-card ev-card-sm">
                    <div style={{ color: 'var(--ev-muted)', fontSize: 11 }}>Claude</div>
                    <strong>{r.c} ({r.cO}/{r.cF})</strong>
                  </div>
                  <div className="ev-card ev-card-sm">
                    <div style={{ color: 'var(--ev-muted)', fontSize: 11 }}>Codex</div>
                    <strong>{isNum(r.g) ? `${r.g} (${r.gO}/${r.gF})` : isEn ? '1J case' : '1J кейс'}</strong>
                  </div>
                  <div className="ev-card ev-card-sm">
                    <div style={{ color: 'var(--ev-muted)', fontSize: 11 }}>Agy</div>
                    <strong>{isNum(r.a) ? `${r.a} (${r.aO}/${r.aF})` : isEn ? '1J case' : '1J кейс'}</strong>
                  </div>
                  <div className="ev-card ev-card-sm">
                    <div style={{ color: 'var(--ev-muted)', fontSize: 11 }}>{isEn ? 'Orchestration' : 'Оркестрация'}</div>
                    <strong>{r.w}w · {r.rep}r · Cache {isNum(r.chp) ? `${r.chp}%` : 'n/a'}</strong>
                  </div>
                </div>
                {r.audit && (
                  <div className="ev-card ev-card-sm" style={{ fontSize: 12 }}>
                    <strong>Risk Audit ({shortScheme(r.scheme)}):</strong> {r.audit.trig}/{r.audit.total} triggered ({r.audit.crit} critical / {r.audit.mat} material / {r.audit.strong} strong), {isEn ? 'judge disputes:' : 'диспутов судей:'} {r.audit.disputes}
                    {r.audit.ids.length > 0 && (
                      <div style={{ marginTop: 4, color: 'var(--ev-muted)' }}>
                        {isEn ? 'Risks:' : 'Риски:'} {r.audit.ids.map((id) => <code key={id} style={{ marginRight: 5 }}>{id}</code>)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </details>
          ))}

          <section className="ev-card ev-stack">
            <h2 style={{ fontSize: 15.5 }}>
              {isEn
                ? 'Complexity ladder L2 → L3 → L4 → L5 (neutral Claude)'
                : 'Лестница сложности L2 → L3 → L4 → L5 (по нейтральному Claude)'}
            </h2>
            <div className="ev-scroll-x">
              <table className="ev-table">
                <thead>
                  <tr>
                    <th>{isEn ? 'Tier / Case' : 'Уровень / Кейс'}</th>
                    <th>{isEn ? 'Model / Profile' : 'Модель / Профиль'}</th>
                    <th>{isEn ? 'Flow' : 'Флоу'}</th>
                    <th>{isEn ? 'Scheme' : 'Схема'}</th>
                    <th style={{ textAlign: 'right' }}>Claude (O/F)</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Checks' : 'Чеки'}</th>
                    <th style={{ textAlign: 'right' }}>W / R</th>
                    <th style={{ textAlign: 'right' }}>{isEn ? 'Time' : 'Время'}</th>
                    <th style={{ textAlign: 'right' }}>Uncached</th>
                  </tr>
                </thead>
                <tbody>
                  {EVAL_DATA.l2l3.map((r) => (
                    <tr key={`${r.tier}:${r.scheme || 'direct'}:${r.model}:${r.flow}`}>
                      <td style={{ fontWeight: 600 }}>{r.tier} · {r.caseId}</td>
                      <td>{r.model}</td>
                      <td>{r.flow}</td>
                      <td>
                        <span className={`ev-badge ${schemeBadgeCls(r.scheme || 'direct')}`}>
                          {shortScheme(r.scheme || 'direct')}
                        </span>
                      </td>
                      <td className="ev-tabular" style={{ textAlign: 'right', fontWeight: 700 }}>{r.c.toFixed(1)} ({r.o}/{r.f})</td>
                      <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.chk}</td>
                      <td className="ev-tabular" style={{ textAlign: 'right' }}>{r.w} / {r.rep}</td>
                      <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtDur(r.dur)}</td>
                      <td className="ev-tabular" style={{ textAlign: 'right' }}>{fmtK(r.unc)}{isNum(r.unc) && isIncompleteUsage(r.um) ? '*' : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ev-muted)' }}>
              {isEn ? (
                <>
                  <strong>*</strong> — incomplete/partial token usage (<code>measured-X/Y</code> with <code>X &lt; Y</code> on early <code>direct</code> runs, or <code>completeness === &quot;partial&quot;</code> on <code>risk-audit:*</code>). <code>direct</code> typically grades ~3–5 {ptsUnit} softer than <code>risk-audit:*</code>; compare rows within a single scheme.
                </>
              ) : (
                <>
                  <strong>*</strong> — неполный/partial замер токенов (<code>measured-X/Y</code> с <code>X &lt; Y</code> в ранних <code>direct</code>-прогонах или <code>completeness === &quot;partial&quot;</code> в <code>risk-audit:*</code>). Линейка <code>direct</code> обычно на ~3–5 {ptsUnit} мягче <code>risk-audit:*</code>, сравнивайте строки внутри одной схемы.
                </>
              )}
            </div>
          </section>
        </div>
      )}

      <HoverTooltip tip={tip} onClose={() => setTip(null)} />
    </EvalShell>
  )
}
