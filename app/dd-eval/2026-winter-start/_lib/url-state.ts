import type { JudgingScheme } from '../_data/eval-data'

export type RawSearchParams = Record<string, string | string[] | undefined>

export type EvalTabKey = 'overview' | 'resources' | 'aspects' | 'cards'
export type EvalJudgeKey = 'consensus' | 'claude' | 'codex' | 'agy'
export type EvalSortKey = 'label' | 'score' | 'duration' | 'uncached' | 'output' | 'works'
export type EvalTierFilter = 'all' | 'L2' | 'L3' | 'L4' | 'L5'
export type EvalSchemeFilter = 'all' | JudgingScheme
export type EvalVendorFilter = 'all' | 'codex' | 'agy' | 'opencode'
export type EvalFlowFilter = 'all' | 'sdlc-deep' | 'sdlc-free' | 'sdlc-balanced'
export type EvalClassFilter = 'all' | 'astra' | 'solo-senior' | 'hybrid' | 'solo-junior'
export type EvalTokMode = 'uncached' | 'output' | 'cachePct' | 'efficiency'
export type EvalParetoX = 'dur' | 'uncached' | 'output' | 'works'
export type EvalAspectGroup = 'cells' | 'ctier' | 'vendor' | 'flow' | 'profile'

export type JudgeTabKey = 'calibration' | 'correlations' | 'heatmap' | 'cases'
export type JudgeSliceKey =
  | 'canonical16'
  | 'withHistoricalFails'
  | 'riskAuditV2'
  | 'riskAuditV21'
  | 'riskAuditV1'
  | 'allRuns'
export type JudgeHmFilter = 'all' | 'spread'
export type JudgeHSort = 'l' | 'c' | 'g' | 'a' | 'cons' | 'sp'

export const MAX_COMPARE_KEYS = 3

export const DEFAULT_COMPARE_KEYS: string[] = [
  'wave4-astra::profile_codex-astra-xhigh_sdlc-free',
  'wave6b-astra63-free::profile_codex-astra-63-high_sdlc-free',
  'wave2-codex::profile_codex-sol-luna_sdlc-deep',
]

export function getParam(sp: RawSearchParams | undefined, key: string): string | null {
  if (!sp) return null
  const val = sp[key]
  if (typeof val === 'string') return val
  if (Array.isArray(val) && typeof val[0] === 'string') return val[0]
  return null
}

function pickEnum<T extends string>(
  raw: string | null,
  allowed: readonly T[],
  fallback: T
): T {
  if (raw && (allowed as readonly string[]).includes(raw)) {
    return raw as T
  }
  return fallback
}

export function replaceSearchParams(updates: Record<string, string | null>): void {
  if (typeof window === 'undefined') return
  const current = window.location.search
  const params = new URLSearchParams(current)
  for (const [k, v] of Object.entries(updates)) {
    if (v === null || v === '') {
      params.delete(k)
    } else {
      params.set(k, v)
    }
  }
  const nextQuery = params.toString()
  const nextSearch = nextQuery ? `?${nextQuery}` : ''
  if (nextSearch === current) return
  const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`
  window.history.replaceState(window.history.state, '', nextUrl)
}

export interface EvalUrlState {
  tab: EvalTabKey
  ctier: EvalTierFilter
  schemeFilter: EvalSchemeFilter
  includeArchive: boolean
  vendor: EvalVendorFilter
  flow: EvalFlowFilter
  tier: EvalClassFilter
  selectedProfiles: string[]
  judge: EvalJudgeKey
  sortKey: EvalSortKey
  sortDir: 'asc' | 'desc'
  compareKeys: string[]
  tokMode: EvalTokMode
  px: EvalParetoX
  agroup: EvalAspectGroup
}

const EVAL_TABS = ['overview', 'resources', 'aspects', 'cards'] as const
const EVAL_TIERS = ['all', 'L2', 'L3', 'L4', 'L5'] as const
const EVAL_SCHEMES = ['all', 'direct', 'risk-audit:v2', 'risk-audit:v2.1', 'risk-audit:v1'] as const
const EVAL_VENDORS = ['all', 'codex', 'agy', 'opencode'] as const
const EVAL_FLOWS = ['all', 'sdlc-deep', 'sdlc-free', 'sdlc-balanced'] as const
const EVAL_CLASSES = ['all', 'astra', 'solo-senior', 'hybrid', 'solo-junior'] as const
const EVAL_JUDGES = ['consensus', 'claude', 'codex', 'agy'] as const
const EVAL_SORTS = ['score', 'label', 'duration', 'uncached', 'output', 'works'] as const
const SORT_DIRS = ['desc', 'asc'] as const
const EVAL_TOK_MODES = ['uncached', 'output', 'cachePct', 'efficiency'] as const
const EVAL_PARETO_X = ['dur', 'uncached', 'output', 'works'] as const
const EVAL_AGROUPS = ['cells', 'ctier', 'vendor', 'flow', 'profile'] as const

function sameStringArray(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false
  }
  return true
}

export function parseEvalUrlState(
  sp: RawSearchParams | undefined,
  validRunKeys: Set<string>,
  validProfileIds: Set<string>
): EvalUrlState {
  const archRaw = getParam(sp, 'arch')
  const includeArchive = archRaw === '1' || archRaw === 'true'

  const profilesRaw = getParam(sp, 'profiles')
  const selectedProfiles: string[] = []
  if (profilesRaw) {
    const seen = new Set<string>()
    for (const rawId of profilesRaw.split(',')) {
      const id = rawId.trim()
      if (id && id !== 'all' && validProfileIds.has(id) && !seen.has(id)) {
        seen.add(id)
        selectedProfiles.push(id)
      }
    }
  }

  const compareRaw = getParam(sp, 'compare')
  let compareKeys: string[]
  if (compareRaw === 'none') {
    compareKeys = []
  } else if (compareRaw) {
    const seen = new Set<string>()
    const parsed: string[] = []
    for (const rawKey of compareRaw.split(',')) {
      const key = rawKey.trim()
      if (key && validRunKeys.has(key) && !seen.has(key)) {
        seen.add(key)
        parsed.push(key)
        if (parsed.length >= MAX_COMPARE_KEYS) break
      }
    }
    compareKeys = parsed.length > 0 ? parsed : DEFAULT_COMPARE_KEYS.filter((k) => validRunKeys.has(k))
  } else {
    compareKeys = DEFAULT_COMPARE_KEYS.filter((k) => validRunKeys.has(k))
  }

  return {
    tab: pickEnum(getParam(sp, 'tab'), EVAL_TABS, 'overview'),
    ctier: pickEnum(getParam(sp, 'tier'), EVAL_TIERS, 'all'),
    schemeFilter: pickEnum(getParam(sp, 'scheme'), EVAL_SCHEMES, 'all'),
    includeArchive,
    vendor: pickEnum(getParam(sp, 'vendor'), EVAL_VENDORS, 'all'),
    flow: pickEnum(getParam(sp, 'flow'), EVAL_FLOWS, 'all'),
    tier: pickEnum(getParam(sp, 'class'), EVAL_CLASSES, 'all'),
    selectedProfiles,
    judge: pickEnum(getParam(sp, 'judge'), EVAL_JUDGES, 'consensus'),
    sortKey: pickEnum(getParam(sp, 'sort'), EVAL_SORTS, 'score'),
    sortDir: pickEnum(getParam(sp, 'dir'), SORT_DIRS, 'desc'),
    compareKeys,
    tokMode: pickEnum(getParam(sp, 'tok'), EVAL_TOK_MODES, 'uncached'),
    px: pickEnum(getParam(sp, 'px'), EVAL_PARETO_X, 'dur'),
    agroup: pickEnum(getParam(sp, 'agroup'), EVAL_AGROUPS, 'cells'),
  }
}

export function serializeEvalUrlState(state: EvalUrlState): Record<string, string | null> {
  return {
    tab: state.tab === 'overview' ? null : state.tab,
    tier: state.ctier === 'all' ? null : state.ctier,
    scheme: state.schemeFilter === 'all' ? null : state.schemeFilter,
    arch: state.includeArchive ? '1' : null,
    vendor: state.vendor === 'all' ? null : state.vendor,
    flow: state.flow === 'all' ? null : state.flow,
    class: state.tier === 'all' ? null : state.tier,
    profiles: state.selectedProfiles.length > 0 ? state.selectedProfiles.join(',') : null,
    judge: state.judge === 'consensus' ? null : state.judge,
    sort: state.sortKey === 'score' ? null : state.sortKey,
    dir: state.sortDir === 'desc' ? null : state.sortDir,
    compare:
      state.compareKeys.length === 0
        ? 'none'
        : sameStringArray(state.compareKeys, DEFAULT_COMPARE_KEYS)
          ? null
          : state.compareKeys.join(','),
    tok: state.tokMode === 'uncached' ? null : state.tokMode,
    px: state.px === 'dur' ? null : state.px,
    agroup: state.agroup === 'cells' ? null : state.agroup,
  }
}

export interface JudgeUrlState {
  tab: JudgeTabKey
  slice: JudgeSliceKey
  vendor: EvalVendorFilter
  flow: EvalFlowFilter
  hmFilter: JudgeHmFilter
  hSort: JudgeHSort
  hDir: 'asc' | 'desc'
}

const JUDGE_TABS = ['calibration', 'correlations', 'heatmap', 'cases'] as const
const JUDGE_SLICES = [
  'canonical16',
  'withHistoricalFails',
  'riskAuditV2',
  'riskAuditV21',
  'riskAuditV1',
  'allRuns',
] as const
const JUDGE_HM = ['all', 'spread'] as const
const JUDGE_HSORTS = ['sp', 'l', 'c', 'g', 'a', 'cons'] as const

export function parseJudgeUrlState(sp: RawSearchParams | undefined): JudgeUrlState {
  return {
    tab: pickEnum(getParam(sp, 'tab'), JUDGE_TABS, 'calibration'),
    slice: pickEnum(getParam(sp, 'slice'), JUDGE_SLICES, 'canonical16'),
    vendor: pickEnum(getParam(sp, 'vendor'), EVAL_VENDORS, 'all'),
    flow: pickEnum(getParam(sp, 'flow'), EVAL_FLOWS, 'all'),
    hmFilter: pickEnum(getParam(sp, 'hm'), JUDGE_HM, 'all'),
    hSort: pickEnum(getParam(sp, 'hsort'), JUDGE_HSORTS, 'sp'),
    hDir: pickEnum(getParam(sp, 'hdir'), SORT_DIRS, 'desc'),
  }
}

export function serializeJudgeUrlState(state: JudgeUrlState): Record<string, string | null> {
  return {
    tab: state.tab === 'calibration' ? null : state.tab,
    slice: state.slice === 'canonical16' ? null : state.slice,
    vendor: state.vendor === 'all' ? null : state.vendor,
    flow: state.flow === 'all' ? null : state.flow,
    hm: state.hmFilter === 'all' ? null : state.hmFilter,
    hsort: state.hSort === 'sp' ? null : state.hSort,
    hdir: state.hDir === 'desc' ? null : state.hDir,
  }
}

export function buildRedirectWithParams(
  targetPath: string,
  sp: RawSearchParams | undefined
): string {
  if (!sp) return targetPath
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === 'string') {
      params.append(k, v)
    } else if (Array.isArray(v)) {
      for (const item of v) {
        if (typeof item === 'string') params.append(k, item)
      }
    }
  }
  const qs = params.toString()
  return qs ? `${targetPath}?${qs}` : targetPath
}
