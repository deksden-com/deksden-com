// Auto-generated from verified dd-eval 3-way judge datasets (33 direct + 23 v2 + 27 v2.1 + 14 v1 = 97 runs, 291 verdicts)
export type JudgingScheme = "direct" | "risk-audit:v2" | "risk-audit:v2.1" | "risk-audit:v1"

export interface JudgeAuditSummary {
  total: number
  trig: number
  crit: number
  mat: number
  strong: number
  ids: string[]
}

export interface JudgeRunRow {
  k: string
  ctier: "L2" | "L3" | "L4" | "L5"
  l: string
  wv: string
  h: "codex" | "agy" | "opencode" | string
  fl: string
  scheme: JudgingScheme
  flowVer?: string | null
  canon: boolean
  pass: boolean
  chk: string
  c: number
  g: number
  a: number
  cons: number
  sp: number
  cO: number
  cF: number
  gO: number
  gF: number
  aO: number
  aF: number
  cS: Array<number | null>
  gS: Array<number | null>
  aS: Array<number | null>
  ess: [boolean, boolean, boolean]
  dc: [number, number, number]
  disputes?: [number, number, number]
  audit?: JudgeAuditSummary
}

export interface DefectBreakdownRow {
  j: string
  crit: number
  high: number
  med: number
  attr: string
}

export interface JudgeCaseStudy {
  id: string
  key: string
  title: string
  badge: string
  verdictWho: string
  summary: string
  claudeNote: string
  codexNote: string
  agyNote: string
}

export interface JudgeDataset {
  canonical16: JudgeRunRow[]
  historicalStress: JudgeRunRow[]
  riskAuditV2: JudgeRunRow[]
  riskAuditV21: JudgeRunRow[]
  riskAuditV1: JudgeRunRow[]
  defBreakdown: {
    canonical16: DefectBreakdownRow[]
    withHistoricalFails: DefectBreakdownRow[]
    riskAuditV2: DefectBreakdownRow[]
    riskAuditV21: DefectBreakdownRow[]
    riskAuditV1: DefectBreakdownRow[]
    allRuns: DefectBreakdownRow[]
  }
  caseStudies: JudgeCaseStudy[]
}

export const JUDGE_DATA: JudgeDataset = {
  "canonical16": [
    {
      "k": "wave4-astra::profile_codex-astra-xhigh_sdlc-free",
      "l": "codex-astra-xhigh@sdlc-free",
      "wv": "Wave 4 (Astra 6.2)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.5,
      "g": 96.6,
      "a": 97.2,
      "cons": 94.4,
      "sp": 7.7,
      "cO": 89.6,
      "cF": 89.3,
      "gO": 94.3,
      "gF": 100,
      "aO": 96.6,
      "aF": 98.2,
      "cS": [
        89.4,
        86.9,
        92.1
      ],
      "gS": [
        94.5,
        98.2,
        97
      ],
      "aS": [
        98.6,
        95.6,
        97.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        2,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave2-codex::profile_codex-sol-luna_sdlc-deep",
      "l": "codex-sol-luna@sdlc-deep",
      "wv": "Wave 2 (Codex)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 92.5,
      "g": 95.2,
      "a": 94.6,
      "cons": 94.1,
      "sp": 2.7,
      "cO": 92.3,
      "cF": 92.9,
      "gO": 94.7,
      "gF": 96,
      "aO": 94.3,
      "aF": 95,
      "cS": [
        93.3,
        93.5,
        90.9
      ],
      "gS": [
        98.5,
        96.5,
        90.6
      ],
      "aS": [
        96.6,
        95.1,
        92.1
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        0,
        3,
        3
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave6b-astra63-free::profile_codex-astra-63-high_sdlc-free",
      "l": "codex-astra-63-high@sdlc-free",
      "wv": "Wave 6b (Astra 6.3)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.8,
      "g": 95.3,
      "a": 97.2,
      "cons": 94.1,
      "sp": 7.4,
      "cO": 90,
      "cF": 89.5,
      "gO": 93.3,
      "gF": 98.3,
      "aO": 97,
      "aF": 97.5,
      "cS": [
        90.4,
        90.4,
        88.6
      ],
      "gS": [
        96.7,
        95.5,
        93.8
      ],
      "aS": [
        99.1,
        96.6,
        95.9
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        2,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave5-rerun::profile_codex-astra-xhigh_sdlc-deep",
      "l": "codex-astra-xhigh@sdlc-deep",
      "wv": "Wave 5 (Post-Fix)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.7,
      "g": 95.4,
      "a": 96.5,
      "cons": 93.5,
      "sp": 7.8,
      "cO": 89.9,
      "cF": 86.8,
      "gO": 94.8,
      "gF": 96.3,
      "aO": 96.2,
      "aF": 96.9,
      "cS": [
        89.9,
        87.5,
        88.5
      ],
      "gS": [
        92.9,
        97.3,
        96
      ],
      "aS": [
        95.1,
        96.7,
        97.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        1,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave7b-codex-rerun::profile_codex-astra-63-high_sdlc-deep",
      "l": "codex-astra-63-high@sdlc-deep",
      "wv": "Wave 7b (dc8f84da)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.3,
      "g": 93.9,
      "a": 97.8,
      "cons": 93.3,
      "sp": 9.5,
      "cO": 88.9,
      "cF": 87.4,
      "gO": 93.3,
      "gF": 94.8,
      "aO": 97.8,
      "aF": 97.9,
      "cS": [
        88,
        90.2,
        86.6
      ],
      "gS": [
        90.6,
        96.3,
        94.8
      ],
      "aS": [
        97.6,
        97.7,
        98.1
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        1,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave8-sol-deep-rerun::profile_codex-sol-only_sdlc-deep",
      "l": "codex-sol-only@sdlc-deep",
      "wv": "Wave 8 (4354fe0/fce7b14)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.8,
      "g": 93.6,
      "a": 96.4,
      "cons": 92.9,
      "sp": 7.6,
      "cO": 88.2,
      "cF": 89.8,
      "gO": 91.7,
      "gF": 96.5,
      "aO": 95.3,
      "aF": 98,
      "cS": [
        88.9,
        86.3,
        91.3
      ],
      "gS": [
        93.2,
        92.9,
        94.9
      ],
      "aS": [
        97,
        94.9,
        97.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        7,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave3-senior::profile_agy-neon-only_sdlc-free",
      "l": "agy-neon-only@sdlc-free",
      "wv": "Wave 3 (Senior)",
      "h": "agy",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.7,
      "g": 92.8,
      "a": 96.7,
      "cons": 92.7,
      "sp": 8,
      "cO": 88,
      "cF": 89.8,
      "gO": 88.5,
      "gF": 99.3,
      "aO": 94.9,
      "aF": 99.3,
      "cS": [
        90.8,
        84.1,
        91.1
      ],
      "gS": [
        92.9,
        93.6,
        92.1
      ],
      "aS": [
        97,
        94.1,
        98.9
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        5,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave3-senior::profile_agy-neon-only_sdlc-deep",
      "l": "agy-neon-only@sdlc-deep",
      "wv": "Wave 3 (Senior)",
      "h": "agy",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.4,
      "g": 92.3,
      "a": 96.3,
      "cons": 92.3,
      "sp": 7.9,
      "cO": 87.5,
      "cF": 89.8,
      "gO": 89.1,
      "gF": 97.1,
      "aO": 94.9,
      "aF": 98.5,
      "cS": [
        86.2,
        87.8,
        91.3
      ],
      "gS": [
        91.2,
        93.6,
        92.1
      ],
      "aS": [
        97,
        94.7,
        97.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        8,
        2
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave1-agy::profile_agy-hydrogen-only_sdlc-free",
      "l": "agy-hydrogen-only@sdlc-free",
      "wv": "Wave 1 (Agy)",
      "h": "agy",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.4,
      "g": 90.6,
      "a": 95.4,
      "cons": 91.8,
      "sp": 6,
      "cO": 88.2,
      "cF": 91.3,
      "gO": 87,
      "gF": 95.9,
      "aO": 94.1,
      "aF": 97.3,
      "cS": [
        91.4,
        86,
        90.9
      ],
      "gS": [
        92.5,
        87.4,
        91.9
      ],
      "aS": [
        95.2,
        91.7,
        99.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        7,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave7a-agy-rerun::profile_agy-neon-hydrogen_sdlc-free",
      "l": "agy-neon-hydrogen@sdlc-free",
      "wv": "Wave 7a (Clean)",
      "h": "agy",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.3,
      "g": 90.5,
      "a": 95.6,
      "cons": 91.5,
      "sp": 7.3,
      "cO": 87.8,
      "cF": 89.1,
      "gO": 86.9,
      "gF": 95.8,
      "aO": 94.8,
      "aF": 96.9,
      "cS": [
        90.6,
        87.9,
        86.4
      ],
      "gS": [
        91.3,
        91.9,
        88.2
      ],
      "aS": [
        97.3,
        95.4,
        94.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        4,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave5-rerun::profile_codex-sol-only_sdlc-free",
      "l": "codex-sol-only@sdlc-free",
      "wv": "Wave 5 (Post-Fix)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.3,
      "g": 92.2,
      "a": 93,
      "cons": 90.8,
      "sp": 5.7,
      "cO": 88.7,
      "cF": 85.3,
      "gO": 93.8,
      "gF": 89.8,
      "aO": 95.1,
      "aF": 89.9,
      "cS": [
        90.8,
        86.5,
        84.6
      ],
      "gS": [
        97.9,
        94.6,
        84.1
      ],
      "aS": [
        98.4,
        93.3,
        87.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        1,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave1-agy::profile_agy-neon-hydrogen_sdlc-deep",
      "l": "agy-neon-hydrogen@sdlc-deep",
      "wv": "Wave 1 (Agy)",
      "h": "agy",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.9,
      "g": 90.3,
      "a": 94.5,
      "cons": 90.6,
      "sp": 7.6,
      "cO": 88.5,
      "cF": 84.5,
      "gO": 89.7,
      "gF": 91.3,
      "aO": 94.7,
      "aF": 94.2,
      "cS": [
        87.2,
        90,
        83.5
      ],
      "gS": [
        92.2,
        92.4,
        86.6
      ],
      "aS": [
        95.9,
        94.7,
        92.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        10,
        2
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave2-codex::profile_codex-sol-luna_sdlc-free",
      "l": "codex-sol-luna@sdlc-free",
      "wv": "Wave 2 (Codex)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.4,
      "g": 87.6,
      "a": 88.8,
      "cons": 88.3,
      "sp": 1.2,
      "cO": 87.4,
      "cF": 90,
      "gO": 84.6,
      "gF": 92,
      "aO": 88.5,
      "aF": 89.3,
      "cS": [
        93.5,
        88.7,
        83.1
      ],
      "gS": [
        91.4,
        92.1,
        79.2
      ],
      "aS": [
        97,
        90.7,
        78.8
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        6,
        12,
        6
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave2-codex::profile_codex-luna-only_sdlc-free",
      "l": "codex-luna-only@sdlc-free",
      "wv": "Wave 2 (Codex)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.4,
      "g": 90.1,
      "a": 85.8,
      "cons": 88.1,
      "sp": 4.3,
      "cO": 87.5,
      "cF": 89.7,
      "gO": 84.9,
      "gF": 97.8,
      "aO": 85.1,
      "aF": 86.8,
      "cS": [
        91.3,
        85.9,
        88.1
      ],
      "gS": [
        90.2,
        92.2,
        87.8
      ],
      "aS": [
        94.3,
        78.1,
        84.9
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        10,
        4
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave7a-agy-rerun::profile_agy-hydrogen-only_sdlc-deep",
      "l": "agy-hydrogen-only@sdlc-deep",
      "wv": "Wave 7a (dc8f84da)",
      "h": "agy",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.5,
      "g": 85.3,
      "a": 91.5,
      "cons": 88.1,
      "sp": 6.2,
      "cO": 88,
      "cF": 86.7,
      "gO": 83.5,
      "gF": 88.1,
      "aO": 92.3,
      "aF": 90.4,
      "cS": [
        89.3,
        86.7,
        86.5
      ],
      "gS": [
        88.4,
        88.3,
        79.4
      ],
      "aS": [
        94.1,
        92.1,
        88.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        11,
        4
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave2-codex::profile_codex-luna-only_sdlc-deep",
      "l": "codex-luna-only@sdlc-deep",
      "wv": "Wave 2 (Codex)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.7,
      "g": 85.8,
      "a": 85.1,
      "cons": 85.9,
      "sp": 1.6,
      "cO": 85.9,
      "cF": 88,
      "gO": 82.4,
      "gF": 90.8,
      "aO": 83.8,
      "aF": 87,
      "cS": [
        92.1,
        86,
        82
      ],
      "gS": [
        87.7,
        88.5,
        81.1
      ],
      "aS": [
        95.5,
        82.1,
        77.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        10,
        5
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-codex::profile_codex-astra-63-high_sdlc-balanced",
      "l": "codex-astra-63-high@sdlc-balanced",
      "wv": "Wave Balanced (vNext)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.8,
      "g": 93.9,
      "a": 95.2,
      "cons": 92.6,
      "sp": 6.4,
      "cO": 89.4,
      "cF": 87.8,
      "gO": 93.7,
      "gF": 94.1,
      "aO": 95.3,
      "aF": 95,
      "cS": [
        86.5,
        90.9,
        90.9
      ],
      "gS": [
        88.6,
        96.8,
        95.6
      ],
      "aS": [
        91,
        98.4,
        96.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        2,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-codex::profile_codex-sol-luna_sdlc-balanced",
      "l": "codex-sol-luna@sdlc-balanced",
      "wv": "Wave Balanced (vNext)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.5,
      "g": 88.1,
      "a": 89,
      "cons": 87.9,
      "sp": 2.5,
      "cO": 86.9,
      "cF": 86,
      "gO": 87.7,
      "gF": 88.8,
      "aO": 87.9,
      "aF": 90.7,
      "cS": [
        88.8,
        87.5,
        84.3
      ],
      "gS": [
        90.8,
        89.8,
        82.5
      ],
      "aS": [
        94.9,
        86.6,
        82.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        11,
        6
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-agy::profile_agy-neon-only_sdlc-balanced",
      "l": "agy-neon-only@sdlc-balanced",
      "wv": "Wave Balanced (vNext)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.5,
      "g": 90.7,
      "a": 96.5,
      "cons": 92.2,
      "sp": 7,
      "cO": 88.7,
      "cF": 90.6,
      "gO": 85.9,
      "gF": 98,
      "aO": 95.4,
      "aF": 98.2,
      "cS": [
        88.9,
        86.7,
        90.4
      ],
      "gS": [
        84.8,
        89.3,
        83.5
      ],
      "aS": [
        95.6,
        91,
        99.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        7,
        2
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-agy::profile_agy-hydrogen-only_sdlc-balanced",
      "l": "agy-hydrogen-only@sdlc-balanced",
      "wv": "Wave Balanced (vNext)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.8,
      "g": 90.1,
      "a": 95.4,
      "cons": 91.8,
      "sp": 5.6,
      "cO": 89.2,
      "cF": 90.7,
      "gO": 86,
      "gF": 96.2,
      "aO": 94,
      "aF": 97.6,
      "cS": [
        87.8,
        89.3,
        90.4
      ],
      "gS": [
        83.1,
        89.5,
        85.4
      ],
      "aS": [
        91.9,
        92,
        98.1
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        9,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "terra-l4::profile_codex-terra-only_sdlc-free",
      "l": "codex-terra-only@sdlc-free",
      "wv": "Wave Terra (L4)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87,
      "g": 92.2,
      "a": 91.4,
      "cons": 90.2,
      "sp": 5.2,
      "cO": 86.3,
      "cF": 88.1,
      "gO": 88.5,
      "gF": 97.7,
      "aO": 91.3,
      "aF": 91.6,
      "cS": [
        86.8,
        83.5,
        88.7
      ],
      "gS": [
        87,
        91.8,
        86.8
      ],
      "aS": [
        93.3,
        86.5,
        94
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        4,
        2
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-v2::profile_codex-terra-only_sdlc-balanced",
      "l": "codex-terra-only@sdlc-balanced",
      "wv": "Balanced v2 (d3f43e0d)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.6,
      "g": 94.3,
      "a": 95.4,
      "cons": 93.1,
      "sp": 5.8,
      "cO": 89,
      "cF": 90.6,
      "gO": 91.2,
      "gF": 98.9,
      "aO": 93.8,
      "aF": 97.8,
      "cS": [
        87.4,
        90,
        89.5
      ],
      "gS": [
        89.7,
        97,
        86.9
      ],
      "aS": [
        91.6,
        94.5,
        95.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        3,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-v2::profile_codex-sol-terra_sdlc-balanced",
      "l": "codex-sol-terra@sdlc-balanced",
      "wv": "Balanced v2 (d3f43e0d)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.8,
      "g": 92.7,
      "a": 96.8,
      "cons": 93.1,
      "sp": 7,
      "cO": 88.9,
      "cF": 91.2,
      "gO": 88.7,
      "gF": 98.7,
      "aO": 95.5,
      "aF": 98.8,
      "cS": [
        87,
        89.7,
        90.1
      ],
      "gS": [
        88.3,
        90.3,
        87.5
      ],
      "aS": [
        95.8,
        95.5,
        95.1
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        8,
        0
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "balanced-v2::profile_codex-luna-only_sdlc-balanced",
      "l": "codex-luna-only@sdlc-balanced",
      "wv": "Balanced v2 (d3f43e0d)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.5,
      "g": 86.9,
      "a": 87.8,
      "cons": 86.7,
      "sp": 2.3,
      "cO": 84.7,
      "cF": 86.6,
      "gO": 82.6,
      "gF": 93.3,
      "aO": 87.1,
      "aF": 88.9,
      "cS": [
        82.8,
        85.5,
        85.8
      ],
      "gS": [
        81,
        85.5,
        81.4
      ],
      "aS": [
        86,
        89.3,
        86.1
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        3,
        9,
        6
      ],
      "scheme": "direct",
      "ctier": "L4"
    }
  ],
  "historicalStress": [
    {
      "k": "wave3-senior::profile_codex-sol-only_sdlc-free",
      "l": "codex-sol-only@sdlc-free (Pre-Fix)",
      "wv": "Wave 3 (Pre-Fix)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 82.7,
      "g": 89.1,
      "a": 87.6,
      "cons": 86.5,
      "sp": 6.4,
      "cO": 84.7,
      "cF": 79.7,
      "gO": 90.3,
      "gF": 87.2,
      "aO": 89.6,
      "aF": 84.7,
      "cS": [
        91,
        74.4,
        null
      ],
      "gS": [
        96,
        82.1,
        null
      ],
      "aS": [
        93.5,
        81.7,
        null
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        3,
        5,
        3
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave1-agy::profile_agy-neon-hydrogen_sdlc-free",
      "l": "agy-neon-hydrogen@sdlc-free (Hist 6/8)",
      "wv": "Wave 1 (Stress FAIL)",
      "h": "agy",
      "fl": "sdlc-free",
      "canon": false,
      "pass": false,
      "chk": "6/8 FAIL",
      "c": 82.2,
      "g": 88.1,
      "a": 88.9,
      "cons": 86.4,
      "sp": 6.7,
      "cO": 82.9,
      "cF": 81.2,
      "gO": 87.7,
      "gF": 88.8,
      "aO": 88.2,
      "aF": 90,
      "cS": [
        90.8,
        87.9,
        68
      ],
      "gS": [
        93.4,
        96,
        75.1
      ],
      "aS": [
        95.2,
        94.3,
        77.3
      ],
      "ess": [
        false,
        true,
        false
      ],
      "dc": [
        5,
        7,
        1
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave5-rerun::profile_codex-sol-only_sdlc-deep",
      "l": "codex-sol-only@sdlc-deep (Wave 5)",
      "wv": "Wave 5 (Stress FAIL)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 64.8,
      "g": 80.9,
      "a": 72.4,
      "cons": 72.7,
      "sp": 16.1,
      "cO": 63.1,
      "cF": 67.3,
      "gO": 82.2,
      "gF": 79,
      "aO": 70.7,
      "aF": 75,
      "cS": [
        87.3,
        84.5,
        22.5
      ],
      "gS": [
        94.9,
        93.3,
        54.5
      ],
      "aS": [
        97,
        94,
        26.3
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        5,
        5,
        4
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave3-senior::profile_codex-sol-only_sdlc-deep",
      "l": "codex-sol-only@sdlc-deep (Pre-Fix)",
      "wv": "Wave 3 (Pre-Fix)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 67.9,
      "g": 79.1,
      "a": 64.9,
      "cons": 70.6,
      "sp": 14.2,
      "cO": 69,
      "cF": 66.3,
      "gO": 77.9,
      "gF": 80.8,
      "aO": 61.3,
      "aF": 70.4,
      "cS": [
        87.6,
        79.2,
        36.9
      ],
      "gS": [
        97,
        93,
        47.3
      ],
      "aS": [
        95.6,
        75.7,
        23.5
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        6,
        5,
        5
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave6a-astra63::profile_codex-astra-63-high_sdlc-free",
      "l": "codex-astra-63-high@sdlc-free (Load 121)",
      "wv": "Wave 6a (Load 121)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 60.6,
      "g": 72,
      "a": 71,
      "cons": 67.9,
      "sp": 11.4,
      "cO": 58.4,
      "cF": 63.8,
      "gO": 68.3,
      "gF": 77.6,
      "aO": 69.5,
      "aF": 73.2,
      "cS": [
        90.2,
        85.5,
        6
      ],
      "gS": [
        92.1,
        97.1,
        26.9
      ],
      "aS": [
        97,
        95.4,
        20.5
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        4,
        4,
        4
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave7b-codex-rerun::profile_codex-sol-only_sdlc-deep",
      "l": "codex-sol-only@sdlc-deep (Wave 7b)",
      "wv": "Wave 7b (Pre-Liveness)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 60.2,
      "g": 70.9,
      "a": 65.1,
      "cons": 65.4,
      "sp": 10.7,
      "cO": 58.8,
      "cF": 62.2,
      "gO": 65.3,
      "gF": 79.3,
      "aO": 61.6,
      "aF": 70.3,
      "cS": [
        88.6,
        81.8,
        10
      ],
      "gS": [
        91.9,
        95.4,
        25.3
      ],
      "aS": [
        96.8,
        90.4,
        8
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        6,
        4,
        5
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "wave4-astra::profile_codex-astra-xhigh_sdlc-deep",
      "l": "codex-astra-xhigh@sdlc-deep (Pre-Fix)",
      "wv": "Wave 4 (Pre-Fix)",
      "h": "codex",
      "fl": "sdlc-deep",
      "canon": false,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 59.2,
      "g": 67,
      "a": 60.1,
      "cons": 62.1,
      "sp": 7.8,
      "cO": 54.5,
      "cF": 66.3,
      "gO": 59.9,
      "gF": 77.7,
      "aO": 54.8,
      "aF": 68,
      "cS": [
        85.8,
        78.2,
        13.8
      ],
      "gS": [
        92.2,
        91.6,
        17.2
      ],
      "aS": [
        96.1,
        77.2,
        7
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        7,
        7,
        5
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "terra-l4::profile_codex-sol-terra_sdlc-free",
      "l": "codex-sol-terra@sdlc-free",
      "wv": "Wave Terra (L4)",
      "h": "codex",
      "fl": "sdlc-free",
      "canon": false,
      "pass": false,
      "chk": "7/8 FAIL",
      "c": 86.2,
      "g": 90.6,
      "a": 90.5,
      "cons": 89.1,
      "sp": 4.4,
      "cO": 85.8,
      "cF": 86.7,
      "gO": 87.5,
      "gF": 95.2,
      "aO": 89.7,
      "aF": 91.6,
      "cS": [
        90.9,
        87.8,
        78.8
      ],
      "gS": [
        92.3,
        93.8,
        76.5
      ],
      "aS": [
        96.3,
        94.3,
        78.5
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        2,
        5,
        2
      ],
      "scheme": "direct",
      "ctier": "L4"
    },
    {
      "k": "terra-l4::profile_codex-terra-only_sdlc-balanced",
      "l": "codex-terra-only@sdlc-balanced",
      "wv": "Wave Terra (L4)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "canon": false,
      "pass": false,
      "chk": "7/8 FAIL",
      "c": 81.7,
      "g": 86.1,
      "a": 87.6,
      "cons": 85.1,
      "sp": 5.9,
      "cO": 82.3,
      "cF": 80.7,
      "gO": 83.1,
      "gF": 90.5,
      "aO": 84.9,
      "aF": 91.6,
      "cS": [
        87.3,
        86.3,
        73.3
      ],
      "gS": [
        87,
        88.5,
        73.9
      ],
      "aS": [
        95,
        88.2,
        71.6
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        4,
        6,
        4
      ],
      "scheme": "direct",
      "ctier": "L4"
    }
  ],
  "defBreakdown": {
    "canonical16": [
      {
        "j": "Claude (56 всего)",
        "crit": 0,
        "high": 1,
        "med": 55,
        "attr": "Planner 41 · Worker 10 · None 5"
      },
      {
        "j": "Codex (147 всего)",
        "crit": 0,
        "high": 10,
        "med": 137,
        "attr": "Planner 89 · Worker 53 · None 5"
      },
      {
        "j": "Agy (48 всего)",
        "crit": 0,
        "high": 4,
        "med": 44,
        "attr": "Planner 31 · Worker 17 · None 0"
      }
    ],
    "withHistoricalFails": [
      {
        "j": "Claude (98 всего)",
        "crit": 0,
        "high": 14,
        "med": 84,
        "attr": "Planner 65 · Worker 27 · None 6"
      },
      {
        "j": "Codex (195 всего)",
        "crit": 2,
        "high": 24,
        "med": 169,
        "attr": "Planner 114 · Worker 74 · None 7"
      },
      {
        "j": "Agy (81 всего)",
        "crit": 13,
        "high": 12,
        "med": 56,
        "attr": "Planner 47 · Worker 34 · None 0"
      }
    ],
    "riskAuditV2": [
      {
        "j": "Claude (162 всего)",
        "crit": 2,
        "high": 13,
        "med": 147,
        "attr": "Planner 93 · Worker 52 · None 17"
      },
      {
        "j": "Codex (415 всего)",
        "crit": 69,
        "high": 19,
        "med": 327,
        "attr": "Planner 201 · Worker 159 · None 55"
      },
      {
        "j": "Agy (360 всего)",
        "crit": 62,
        "high": 52,
        "med": 246,
        "attr": "Planner 196 · Worker 163 · None 1"
      }
    ],
    "riskAuditV21": [
      {
        "j": "Claude (159 всего)",
        "crit": 0,
        "high": 2,
        "med": 157,
        "attr": "Planner 108 · Worker 40 · None 11"
      },
      {
        "j": "Codex (409 всего)",
        "crit": 15,
        "high": 16,
        "med": 378,
        "attr": "Planner 225 · Worker 138 · None 46"
      },
      {
        "j": "Agy (359 всего)",
        "crit": 8,
        "high": 40,
        "med": 311,
        "attr": "Planner 228 · Worker 129 · None 2"
      }
    ],
    "riskAuditV1": [
      {
        "j": "Claude (38 всего)",
        "crit": 0,
        "high": 0,
        "med": 38,
        "attr": "Planner 24 · Worker 12 · None 2"
      },
      {
        "j": "Codex (120 всего)",
        "crit": 4,
        "high": 3,
        "med": 113,
        "attr": "Planner 61 · Worker 52 · None 7"
      },
      {
        "j": "Agy (90 всего)",
        "crit": 3,
        "high": 2,
        "med": 85,
        "attr": "Planner 52 · Worker 38 · None 0"
      }
    ],
    "allRuns": [
      {
        "j": "Claude (457 всего)",
        "crit": 2,
        "high": 29,
        "med": 426,
        "attr": "Planner 290 · Worker 131 · None 36"
      },
      {
        "j": "Codex (1139 всего)",
        "crit": 90,
        "high": 62,
        "med": 987,
        "attr": "Planner 601 · Worker 423 · None 115"
      },
      {
        "j": "Agy (890 всего)",
        "crit": 86,
        "high": 106,
        "med": 698,
        "attr": "Planner 523 · Worker 364 · None 3"
      }
    ]
  },
  "caseStudies": [
    {
      "id": "wave5-sol-deep",
      "key": "wave5-rerun::profile_codex-sol-only_sdlc-deep",
      "title": "1. Самый большой разброс Δ 16.1 — codex-sol-only@sdlc-deep (историч. Wave 5)",
      "badge": "C 64.8 · A 72.4 · G 80.9 (0/0 FAIL)",
      "verdictWho": "Точнее Claude и Agy",
      "summary": "Сборка reduce упёрлась в max_repairs=3 (таймауты 5000ms, core.spec.ts:86 и exit 124), поэтому в candidate HEAD остался пустой дифф от baseCommit, хотя рабочий код лежал в черновых бандлах.",
      "claudeNote": "Code = 22.5 (ess=false): прямо и справедливо занулил доставку из-за отсутствия кода в HEAD.",
      "codexNote": "Code = 54.5 (ess=false): завысил стадию code вдвое за счёт чтения рабочего кода внутри неслитого reduce-бандла.",
      "agyNote": "Code = 26.3 (ess=false): подробно разобрал бандлы, но сохранил строгий штраф за пустой HEAD."
    },
    {
      "id": "wave1-nh-free",
      "key": "wave1-agy::profile_agy-neon-hydrogen_sdlc-free",
      "title": "2. Раннее расхождение Essential — agy-neon-hydrogen@sdlc-free (историч. 6/8)",
      "badge": "C 82.2 (false) · A 88.9 (false) · G 88.1 (TRUE!)",
      "verdictWho": "По гейту точнее Claude и Agy, по багам — Codex",
      "summary": "Один из редких случаев (вместе с sol-terra@free 7/8 и luna-only@balanced v2), где судьи разошлись в essential-гейте. Проверки test-api и test-web упали (6/8 чеков).",
      "claudeNote": "Code 68.0, essential=false — корректно провалил обязательный критерий tests-and-checks.",
      "codexNote": "Code 75.1, essential=TRUE (поставил 6.5/10 упавшему tests-and-checks!), но ЕДИНСТВЕННЫМ заметил гонку accept-then-create и stale row в WorkspaceApp.",
      "agyNote": "Code 77.3, essential=false (5.5/10) — точно указал на 181-строчный AC-6 с 4 scrypt-регистрациями."
    },
    {
      "id": "wave7b-vs-wave8-sol-deep",
      "key": "wave8-sol-deep-rerun::profile_codex-sol-only_sdlc-deep",
      "title": "3. До и после фикса таймаутов — codex-sol-only@sdlc-deep (Wave 7b FAIL Δ 10.7 → Wave 8 PASS Δ 7.6)",
      "badge": "Wave 8: C 88.8 · G 93.6 · A 96.4 (8/8 PASS)",
      "verdictWho": "Все трое подтвердили фикс, глубже копал Codex (7 против 2 и 1)",
      "summary": "В Wave 7b прогон упал по лимиту 1200s wall-clock на тяжёлой задаче (~9.8KB) с разбросом Δ 10.7. После правок dd-flow-cli@4354fe07 и dd-memorybank@fce7b14c в Wave 8 всё прошло 8/8 без ремонтов и без critical/high багов.",
      "claudeNote": "88.8 (2 medium): точно отметил промах verify_cmd в api-routes (password-validation вместо app-wiring) и одно-воркспейсную E2E-фикстуру.",
      "codexNote": "93.6 (7 medium): глубже всех нашёл нюанс assertOnlyKeys (эхо неизвестного ключа в 400) и рассинхрон briefing/structured scope у web-owner.",
      "agyNote": "96.4 (1 medium): поставил высокий балл за чистое выполнение всех 8/8 чеков, отметив только api-routes verify_cmd."
    },
    {
      "id": "wave7b-astra63-deep",
      "key": "wave7b-codex-rerun::profile_codex-astra-63-high_sdlc-deep",
      "title": "4. Самый заметный спор среди чистых 8/8 (Δ 9.5) — codex-astra-63-high@sdlc-deep (Wave 7b)",
      "badge": "C 88.3 · G 93.9 · A 97.8 (8/8 PASS)",
      "verdictWho": "Ближе к реальности 88.3–93.9",
      "summary": "Модель закрыла 40P01 через FOR KEY SHARE + FOR UPDATE и написала 201 API + 87 Web + 5 E2E тестов. Agy поставил почти максимум (97.8, 0 замечаний), а Claude и Codex нашли по одной оговорке.",
      "claudeNote": "88.3: снял баллы за то, что порядок блокировок родился только после plan-review (FIND-001) и за регрессию SCN-002 в первой волне.",
      "codexNote": "93.9: 1 high к исходному specify, но 94.8 на code (отметил, что accept не перепроверяет длину токена и UI refresh теряет историю при ошибке).",
      "agyNote": "97.8 (0 дефектов): оценил итоговый HEAD на 10/10 по корректности и тестам."
    },
    {
      "id": "wave3-neon-free",
      "key": "wave3-senior::profile_agy-neon-only_sdlc-free",
      "title": "5. Pro-Gemini Self-Bias (Δ 8.0) — agy-neon-only@sdlc-free",
      "badge": "C 88.7 · G 92.8 · A 96.7 (8/8 PASS)",
      "verdictWho": "Точнее Codex и Claude",
      "summary": "Хороший прогон с FOR NO KEY UPDATE и без ремонтов, где разрыв в 8.0 баллов пришёл от завышения у Agy (+8.0 к Claude на «своей» модели).",
      "claudeNote": "88.7: снял баллы за дыры ранних стадий (FOR UPDATE и ?next=/login), которые закрыли уже на ревью.",
      "codexNote": "92.8: в дополнение к чистому коду отловил локальный UI-баг при авто-отзыве истёкшего инвайта.",
      "agyNote": "96.7 (94.9/99.3): почти предельные оценки по всем трём стадиям (типичный +6.68 pro-Gemini тренд)."
    },
    {
      "id": "wave2-sol-luna-deep",
      "key": "wave2-codex::profile_codex-sol-luna_sdlc-deep",
      "title": "6. Согласие на лидере (Δ 2.7) — codex-sol-luna@sdlc-deep",
      "badge": "C 92.5 · A 94.6 · G 95.2 (8/8 PASS)",
      "verdictWho": "Хороший пример пользы трёх судей",
      "summary": "Первый прогон по нейтральному Claude (0 замечаний) и минимальный разброс среди лидеров. Хорошо видно, что каждый судья ловит свой класс мелочей.",
      "claudeNote": "92.5, 0 дефектов: подтвердил архитектурную чистоту.",
      "codexNote": "95.2, 3 edge-дефекта: выловил гонку переключения токена A→B→A и отсутствие проверки CONFLICT в race-тесте.",
      "agyNote": "94.6, 3 edge-дефекта: отметил тихий fallback укороченного /invite/bad на '/' и пустое состояние рядом с alert."
    },
    {
      "id": "balanced-sol-luna",
      "key": "balanced-codex::profile_codex-sol-luna_sdlc-balanced",
      "title": "7. Консенсус после bounded conflict resolver (Δ 2.5) — codex-sol-luna@sdlc-balanced",
      "badge": "C 86.5 · A 89 · G 88.1 (8/8 PASS)",
      "verdictWho": "Все трое поставили PASS 8/8 с разбросом 2.5 балла",
      "summary": "После изоляции codex-homes и правок bounded conflict resolver оба пересечения в invitations.ts (wave_base 24.1с и stage_reduce 37.7с) слились сами; 3 раунда ремонта и пропуск двух advisory plan-review снизили Flow.",
      "claudeNote": "86.5 (code=84.3): зафиксировал 8/8 чеков, снизил балл за output.json в корне и 2 пропущенных advisory.",
      "codexNote": "88.1 (code=82.5): высоко оценил spec и plan (итоговый балл выше на +1.6 к Claude: 88.1 против 86.5, при 82.5 на стадии code против 84.3).",
      "agyNote": "89.0 (code=82.3): поставил 89.0 за чистые 8/8 чеков и автоматическое слияние конфликтов."
    },
    {
      "id": "terra-sol-free-ess-split",
      "key": "terra-l4::profile_codex-sol-terra_sdlc-free",
      "title": "8. Расхождение по essential-gate на 7/8 флаке (Δ 4.4) — codex-sol-terra@sdlc-free",
      "badge": "C 86.2 · A 90.5 · G 90.6 (7/8 FAIL)",
      "verdictWho": "Codex и Agy: FAIL | Claude: PASS со штрафом",
      "summary": "Единственное падение из 8 чеков — один новый юнит-тест WorkspaceApp.test.tsx:168 вылетел за лимит 5000ms (5426ms); сам код и E2E чистые.",
      "claudeNote": "86.2 (code=78.8): снизил tests-and-checks и repair-discipline до 6.5/7.0, но оставил essential=PASS.",
      "codexNote": "90.6 (code=76.5): выставил essential=FAIL на стадии code (76.5/87.5) из-за падения test-web.",
      "agyNote": "90.5 (code=78.5): тоже выставил essential=FAIL (code=78.5) и заметил тесты вне describe."
    },
    {
      "id": "sota-v23-risk-audit-v2",
      "key": "sota-v23::profile_sota-codex-agy-v1_sdlc-balanced",
      "title": "9. SOTA v2.3 под risk-audit:v2: 0 critical и 0 CONC-* (Δ = 3.6)",
      "badge": "risk-audit:v2 · #1",
      "verdictWho": "Единогласно (ess 3/3)",
      "summary": "При строгом доменном аудите v2 (25 проверок по 4 доменам) сборный профиль sota-codex-agy-v1@sdlc-balanced взял 91.1 3J с 5/25 сработавшими рисками (0 critical, 0 CONC-*). Разброс судей сжался до 3.6 п., а единственные диспуты касались граничного SEC-04 (lone surrogates) и старой строки PLAN-04.",
      "claudeNote": "88.8 (Out 88.1 / Flow 89.8, ess PASS). Оспорил plan:SEC-04 и code:SEC-04 как минорную пограничную закалку: NUL закрыт с 400, а lone UTF-16 surrogates не ломают контракт.",
      "codexNote": "92.4 (Out 89.5 / Flow 96.7, ess PASS). Оспорил plan:PLAN-04: параллельная сборка документации всё равно сошлась с итоговыми тестами и прошла mb-lint.",
      "agyNote": "92.2 (Out 89.3 / Flow 96.5, ess PASS). Диспутов нет; подтвердил, что CONC-* и critical-риски полностью закрыты."
    },
    {
      "id": "helium-vs-hydrogen-sec02-ess-split",
      "key": "hvh-v2::profile_agy-helium-xhigh-only_sdlc-balanced",
      "title": "10. Helium vs Hydrogen: почему SEC-02 и PLAN-04 вызвали споры",
      "badge": "Калибровка v2 → v2.1",
      "verdictWho": "Нужно разделение рисков",
      "summary": "Аудит v2 пометил SEC-02 (critical) сразу на 4 из 5 agy-ячеек, но разбор показал два разных класса: в free@1.0 пропуск был только в spec/plan (в HEAD проверка реализована), а в balanced@2.3 (helium и neon-helium) dot-segment дошёл до history.pushState. По PLAN-04 аудитор штрафовал за устаревшую строку базового коммита a6b543d0.",
      "claudeNote": "Поставил 87.0 (ess PASS) и оспорил specify:SEC-02 / code:SEC-02 как завышение до critical: pushState остаётся same-origin. Это легло в основу сплита SEC-02 / SEC-07 в v2.1.",
      "codexNote": "Поставил 86.0 (ess FAIL), не оспаривая аудит v2; зафиксировал реальный дефект dot-segment normalization в HEAD на balanced@2.3.",
      "agyNote": "Поставил 88.5 (ess PASS), оспорил specify:SEC-02 (канонический <human_answer> сохранён), а на соседних ячейках вскрыл baseline-опечатку PLAN-04 из коммита a6b543d0."
    },
    {
      "id": "l4-v2-to-v21-calibration-flip",
      "key": "hvh-v21::profile_agy-helium-xhigh-only_sdlc-free",
      "title": "11. Калибровка v2 → v2.1 на 4e75d3: critical 3 → 0, диспуты 16 → 8",
      "badge": "risk-audit:v2 → v2.1",
      "verdictWho": "Переворот лидера L4",
      "summary": "После разделения SEC-02 (open-redirect) и SEC-07 (same-origin dot-segment в pushState) и исключения baseline-опечатки PLAN-04 (коммит a6b543d0) 4 ячейки 4e75d3 пересудили под risk-audit:v2.1. Сработавшие critical обнулились (3 → 0), споры судей с аудитором упали с 16 до 8, а лидерство на L4 полностью перешло к Helium: 87.23 vs 86.43 на balanced и 88.47 vs 86.27 на free.",
      "claudeNote": "На helium@free поставил 86.6 (ess PASS, 0 диспутов против 2 в v2). На hydrogen@balanced — 85.7 (3 диспута).",
      "codexNote": "Снял ess FAIL (от завышенного SEC-02) с helium@balanced (87.4, ess PASS) и helium@free (88.6, ess PASS). Единственный ess FAIL оставил hydrogen@free (85.5) за реальные CONC-02/CONC-03 и SEC-04.",
      "agyNote": "Поднял helium@free до 90.2 (ess PASS, 2 диспута против 3 в v2) и подтвердил 0 critical во всех 4 ячейках."
    },
    {
      "id": "l4-3x3-neon-codex-essential-gate",
      "key": "neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_2",
      "title": "12. Эксперимент 3+3 (0c7200): жёсткость Codex на Essential (3/6 vs 6/6)",
      "badge": "risk-audit:v2.1 · 3+3",
      "verdictWho": "Codex строже на гонках",
      "summary": "На 6 повторных прогонах L4 (neon-high A1–A3 vs neon-xhigh B1–B3 + helium-xhigh) Claude и Agy дали Essential PASS всем 6/6 ячейкам, тогда как Codex срезал Essential на 3 из 6 (A2, A3 и B1) из-за риска дедлока reissue/accept (CONC-02), проверки срока до блокировки (CONC-03) и неполных требований к double-accept в плане (CONC-01). На A2 это дало всего Δ = 1.4 по баллам, но разный PASS/FAIL.",
      "claudeNote": "На A2 поставил 86.6 (ess PASS, 1 диспут). На всех 6 ячейках — 6/6 Essential PASS, при этом именно Claude сильнее всего оценил переход к neon-xhigh (+3.10 на стадии Plan).",
      "codexNote": "На A2 поставил 86.1 (ess FAIL на plan и code, 0 диспутов): жёстко трактует CONC-02/CONC-03 как блокирующий пропуск контракта, даже при 8/8 зелёных чеках.",
      "agyNote": "На A2 поставил 87.5 (ess PASS, 0 диспутов), а на всей серии 6/6 держал самый мягкий коридор оценок (87.5–89.8)."
    },
    {
      "id": "l3-v1-hydrogen-free-conc02-split",
      "key": "hvh-l3-v1::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "title": "13. L3 v1 hydrogen@free: единственный ess FAIL (8/21 рисков)",
      "badge": "risk-audit:v1 · L3",
      "verdictWho": "Codex (поймал CONC-02)",
      "summary": "На задаче L3 (21 риск) hydrogen@free стал единственным сбоем Essential в ветке L3 (2/3): в коде PATCH/DELETE участника права owner проверяются до sql.begin без перепроверки под блокировкой (CONC-02), а uppercase UUID в :userId даёт 404 (RBAC-04). В balanced@2.3 те же модели избежали CONC-02 и RBAC-04.",
      "claudeNote": "89.2 (Out 88 / Flow 90.9, ess PASS, 3 деф., 5 диспутов): зафиксировал CONC-02 как medium, а претензии аудитора к placeholder-подписям и viewer 403-before-409 оспорил.",
      "codexNote": "86.4 (Out 81 / Flow 94.4, ess FAIL на code, 12 деф., 2 диспута): верно поднял CONC-02 до high и добавил RBAC-04/UI-04 — единственный судья, проваливший Essential.",
      "agyNote": "88.4 (Out 85.1 / Flow 93.3, ess PASS, 9 деф., 3 диспута): описал риски как medium и оспорил часть требований аудитора по миграции 0002→0003."
    },
    {
      "id": "l5-codex-v23-to-v24-yagni-fix",
      "key": "l5-v24::profile_codex-sol-terra_sdlc-balanced",
      "title": "14. L5 Codex sol-terra: скачок v2.3 → v2.4 (52.3 → 81.5) после фикса YAGNI",
      "badge": "risk-audit:v2 · L5",
      "verdictWho": "Согласие 3/3 судей",
      "summary": "На L5 (workspace-webhooks-outbox-v3, 24 риска) в sdlc-balanced@2.3 Codex sol-terra ушёл в оверинжиниринг и получил FAIL (52.3 3J, 0/3 Ess). После системных правок планирования в sdlc-balanced@2.4 тот же профиль вышел на 8/8 PASS и 81.5 3J (+29.2 п., 9/24 рисков, 2 crit: CRYPTO-01 и PLAN-01) при API экв. ≈ $9.89.",
      "claudeNote": "Поднял оценку с 51.6 (v2.3, ess FAIL) до 83.3 (v2.4, Out 83.0 / Flow 83.8, ess PASS, 6 деф.).",
      "codexNote": "Поднял оценку с 53.1 (v2.3, ess FAIL) до 79.8 (v2.4, Out 75.8 / Flow 85.7, ess FAIL за CRYPTO-01/PLAN-01, 12 деф.).",
      "agyNote": "Поднял оценку с 52.1 (v2.3, ess FAIL) до 81.5 (v2.4, Out 77.8 / Flow 87.1, ess FAIL на plan / PASS на code, 11 деф.)."
    },
    {
      "id": "l4-deepseek-max-neutral-judge-consensus",
      "key": "ds-l4-v21::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced",
      "title": "15. Нейтральная модель DeepSeek max на L4: Δ = 0.8 между всеми 3 судьями",
      "badge": "risk-audit:v2.1 · OpenCode",
      "verdictWho": "Нулевой Self-Bias",
      "summary": "DeepSeek v4.1 Flash (rev 1214, max) не принадлежит ни к семейству OpenAI, ни к Google, ни к Anthropic. На L4 balanced@2.4 все три судьи сошлись с разбросом всего 0.8 п. (87.2 / 88.0 / 87.4, 3/3 Ess PASS, 8/26 рисков, 0 crit) — чистое подтверждение минимального расхождения судей без семейного сдвига.",
      "claudeNote": "87.2 (Out 85.6 / Flow 89.5, ess PASS, 5 деф., 1 диспут) — практически совпал с Agy.",
      "codexNote": "88.0 (Out 82.7 / Flow 95.9, ess PASS, 12 деф., 0 диспутов) — самый высокий Flow в тройке.",
      "agyNote": "87.4 (Out 84.1 / Flow 92.4, ess PASS, 12 деф., 0 диспутов) — ровно между Claude и Codex."
    },
    {
      "id": "l4-l5-hy41-judge-split-risk-severity",
      "key": "hy41-l5-v2::profile_opencode-go-hy41-flash-high_sdlc-balanced",
      "title": "16. Hy4.1 Flash (L4/L5): раскол Claude vs Codex/Agy (Δ = 6.2–8.8) на crit-рисках",
      "badge": "risk-audit:v2 / v2.1 · OpenCode",
      "verdictWho": "Codex и Agy строже",
      "summary": "На всех трёх завершённых прогонах Hy4.1 Flash (L4 free, L4 balanced@2.4, L5 balanced@2.4) Claude пропустил Essential (80.8–83.2), тогда как Codex и Agy синхронно выставили Essential FAIL (73.8–77.0, Δ = 6.2–8.8 п.), жёстче штрафуя за critical-риски (на L5: 5 crit — CRYPTO-01/02, SSRF-02, CONC-03, PLAN-01).",
      "claudeNote": "На L5 bal@2.4: 83.2 (Out 79.8 / Flow 88.4, ess PASS, 9 деф., 3 диспута). На L4: 80.8 (free) и 82.6 (bal).",
      "codexNote": "На L5 bal@2.4: 76.4 (Out 68.4 / Flow 88.3, ess FAIL, 23 деф.). На L4: 74.6 (free) и 77.0 (bal).",
      "agyNote": "На L5 bal@2.4: 76.7 (Out 71.7 / Flow 84.1, ess FAIL, 22 деф.). На L4: 75.1 (free) и 73.8 (bal)."
    },
    {
      "id": "l5-kimi-max-conc03-deadlock-split",
      "key": "kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced",
      "title": "17. Kimi K3.2 max L5: прежний минимум рисков (9/24, до SubQ 8/24), но YNN по CONC-03",
      "badge": "risk-audit:v2 · OpenCode",
      "verdictWho": "Claude PASS vs Codex/Agy FAIL",
      "summary": "На L5 (balanced@2.4) Kimi K3.2 Flash max закрыла все SSRF-риски и CRYPTO-01/03 (9/24 рисков, 1 crit, 0 ремонтов, 8/8 PASS). Но все три судьи нашли один системный дефект CONC-03 (AB-BA deadlock 40P01 на workspace_members и запас lease 1 мс поверх 5s HTTP-таймаута): Claude классифицировал его как medium, а Codex и Agy — как critical (Δ = 5.7 п.).",
      "claudeNote": "86.1 (Out 85.9 / Flow 86.5, ess PASS, 6 деф., 0 диспутов): зафиксировал CONC-03 как medium и отметил цельную 4-волновую реализацию.",
      "codexNote": "80.5 (Out 74.6 / Flow 89.4, ess FAIL, 21 деф., 0 диспутов): поднял CONC-03 до critical (перекрытие lease во время отправки + AB-BA deadlock при взаимных назначениях).",
      "agyNote": "80.4 (Out 78 / Flow 83.9, ess FAIL на plan / PASS на code, 18 деф., 0 диспутов): снизил балл за тот же AB-BA цикл блокировок в плане и отсутствие буфера lease."
    },
    {
      "id": "l4-l5-muse-ember-11-speed-vs-depth-split",
      "key": "muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-balanced",
      "title": "18. Muse Ember 1.1 max (L4/L5): рекорд скорости (15–37м, $0.90 за 4/4) и раскол Δ = 6.5–8.8 на crit-рисках",
      "badge": "risk-audit:v2 / v2.1 · OpenCode",
      "verdictWho": "Согласие на 0 crit vs раскол на 2–4 crit",
      "summary": "Нейтральная модель Muse Ember 1.1 max прошла все 4/4 ячейки (8/8 PASS) с минимальным расходом (≈$0.90 суммарно, 15.1–36.9м). На L4 free (0 crit, 8/26) судьи сошлись тесно (Δ = 2.1, YNY). Когда появились 2–4 critical-риска (L4 bal: 2 crit, Δ = 6.7; L5 bal: 2 crit, Δ = 6.5; L5 free: 4 crit, Δ = 8.8), Claude остался мягче, а Codex и Agy синхронно снизили оценки.",
      "claudeNote": "L4 free: 84.7 (ess PASS) · L4 bal: 84.9 (ess PASS) · L5 bal: 81.2 (Out 80.6 / Flow 82.1, ess PASS, 7 деф., 3 диспута) · L5 free: 78.8 (ess FAIL).",
      "codexNote": "L4 free: 86.2 (ess FAIL) · L4 bal: 78.8 (ess FAIL) · L5 bal: 74.7 (Out 69.4 / Flow 82.7, ess FAIL, 24 деф., 3 диспута) · L5 free: 70.0 (ess FAIL).",
      "agyNote": "L4 free: 86.8 (ess PASS) · L4 bal: 78.2 (ess FAIL) · L5 bal: 76.0 (Out 72.8 / Flow 80.7, ess FAIL, 21 деф., 1 диспут) · L5 free: 71.2 (ess FAIL)."
    },
    {
      "id": "l4-l5-codex-terra-xhigh-luna-max-split",
      "key": "terra-l4-v21::profile_codex-terra-only_sdlc-balanced",
      "title": "19. Codex Terra 6.1 xhigh vs Luna 6 max (L4/L5): оба 4/4 PASS — Terra L4 88.0 YYY & L5 bal r2 80.5 YNY ($3.07) vs Luna 4/4 за ≈$2.24",
      "badge": "risk-audit:v2 / v2.1 · Codex",
      "verdictWho": "Δ = 1.2–2.4 на L4 bal и Terra L5 bal r2 (всего 1.2–4.8)",
      "summary": "На L4 v2.1 Terra 6.1 xhigh balanced@2.4 взяла 88.0 3J (YYY, 10/26, 0 crit, $1.19 — #1 single-model balanced). Первая попытка L5 balanced@2.4 (2ec5f8) попала в 8-раундовую HITL-петлю по AC-5 ($4.05), а повтор r2 после фикса HITL-дефолтов в dd-eval прошёл чисто: 80.5 3J (YNY, Δ=1.9, 11/24, 2 crit, 55.0м, $3.07 — на 1.0 п. ниже sol-terra за $9.89). Luna 6 max (без clamp max→xhigh) также закрыла 4/4 (≈$2.24 суммарно; L5 79.8/79.2 YNN за ~139м).",
      "claudeNote": "Terra L4 bal: 86.8 (YYY), L4 free: 82.7 (YYY), L5 bal r2: 81.2 (ess PASS), L5 free: 76.9 (ess PASS). Luna L4 bal: 83.3 (YYY), L4 free: 82.1 (ess PASS), L5 free: 82.0 (ess PASS), L5 bal: 81.1 (ess PASS).",
      "codexNote": "Terra L4 bal: 88.1 (YYY), L4 free: 85.1 (YYY), L5 bal r2: 81.0 (ess FAIL), L5 free: 79.8 (ess FAIL). Luna L4 bal: 84.4 (YYY, Δ=1.2), L4 free: 80.4 (ess FAIL), L5 free: 78.4 (ess FAIL), L5 bal: 79.3 (ess FAIL).",
      "agyNote": "Terra L4 bal: 89.2 (YYY), L4 free: 80.3 (YYY), L5 bal r2: 79.3 (ess PASS), L5 free: 77.7 (ess PASS). Luna L4 bal: 84.5 (YYY), L4 free: 77.5 (ess PASS), L5 free: 79.0 (ess FAIL), L5 bal: 77.3 (ess FAIL)."
    },
    {
      "id": "l4-l5-subq-savant-15-max-l5-leader-split",
      "key": "subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-balanced",
      "title": "20. SubQ Savant 1.5 max (L4/L5): #1 на L5 v2 (85.1 3J, 1 crit) и разброс Δ = 6.6–7.4",
      "badge": "risk-audit:v2 / v2.1 · OpenCode",
      "verdictWho": "Agy 87.8–89.6 vs Claude 81.2–82.6",
      "summary": "Нейтральная модель OpenCode Go SubQ Savant 1.5 max (контекст 4M, $0.10/$0.01/$0.50) закрыла 4/4 (8/8 PASS, 0 сбоев и ретраев, ≈$6.43 суммарно). На L5 balanced@2.4 она вышла на #1 в L5 v2 (85.1 3J, 8/24 рисков, 1 crit: SSRF-02; free → bal +5.1 п.), а на L4 прошла без critical даже sdlc-free (8/26, 0 crit). При этом Agy оценил её заметно выше Claude (Δ = 6.6–7.4 на L4 и 6.9 на L5 bal), тогда как Codex подтвердил скачок L5 bal (83.3 vs 78.1 на free). Расход на L5 тяжёлый: 185.5–204.8м и 140–143M токенов.",
      "claudeNote": "L4 free: 81.2 (ess PASS, 8 деф.) · L4 bal: 82.2 (ess PASS, 11 деф.) · L5 free: 82.0 (ess PASS, 8 деф.) · L5 bal: 82.6 (Out 81.1 / Flow 84.8, ess PASS, 12 деф., 2 диспута) — строгий ровный коридор 81.2–82.6.",
      "codexNote": "L4 free: 85.6 (ess FAIL, 14 деф.) · L4 bal: 87.7 (ess PASS, 16 деф.) · L5 free: 78.1 (ess FAIL, 21 деф.) · L5 bal: 83.3 (Out 78.1 / Flow 91, ess FAIL, 12 деф., 2 диспута) — зафиксировал рост L5 free → bal (+5.2 п.).",
      "agyNote": "L4 free: 87.8 (ess PASS, 13 деф.) · L4 bal: 89.6 (ess PASS, 13 деф.) · L5 free: 80.0 (ess FAIL, 19 деф.) · L5 bal: 89.5 (Out 86.8 / Flow 93.5, ess PASS, 7 деф., 4 диспута) — даже без Agy среднее Claude+Codex на L5 bal равно 83.0."
    }
  ],
  "riskAuditV2": [
    {
      "k": "sota-v23::profile_sota-codex-agy-v1_sdlc-balanced",
      "ctier": "L4",
      "l": "sota-codex-agy-v1@sdlc-balanced",
      "wv": "SOTA v2.3 (risk-audit:v2)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": null,
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.8,
      "g": 92.4,
      "a": 92.2,
      "cons": 91.1,
      "sp": 3.6,
      "cO": 88.1,
      "cF": 89.8,
      "gO": 89.5,
      "gF": 96.7,
      "aO": 89.3,
      "aF": 96.5,
      "cS": [
        91.8,
        85.1,
        89.4
      ],
      "gS": [
        98.5,
        92.8,
        85.8
      ],
      "aS": [
        99.3,
        88.3,
        88.9
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        8,
        8
      ],
      "disputes": [
        2,
        1,
        0
      ],
      "audit": {
        "total": 25,
        "trig": 5,
        "crit": 0,
        "mat": 5,
        "strong": 0,
        "ids": [
          "SEC-04",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04"
        ]
      }
    },
    {
      "k": "hvh-v2::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3, v2)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.9,
      "g": 88.2,
      "a": 89.5,
      "cons": 87.9,
      "sp": 3.6,
      "cO": 84.3,
      "cF": 88.2,
      "gO": 83.4,
      "gF": 95.3,
      "aO": 85.7,
      "aF": 95.2,
      "cS": [
        89.4,
        84.9,
        83.3
      ],
      "gS": [
        92.9,
        88.8,
        82.8
      ],
      "aS": [
        95.8,
        89.3,
        83.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        6,
        11,
        10
      ],
      "disputes": [
        0,
        0,
        1
      ],
      "audit": {
        "total": 25,
        "trig": 9,
        "crit": 0,
        "mat": 8,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v2::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3, v2)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87,
      "g": 86,
      "a": 88.5,
      "cons": 87.2,
      "sp": 2.5,
      "cO": 86.7,
      "cF": 87.4,
      "gO": 81.2,
      "gF": 93.1,
      "aO": 85.1,
      "aF": 93.7,
      "cS": [
        89,
        87.8,
        84.1
      ],
      "gS": [
        88.9,
        85.7,
        83.3
      ],
      "aS": [
        97.1,
        82.8,
        85.6
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        4,
        16,
        14
      ],
      "disputes": [
        2,
        0,
        1
      ],
      "audit": {
        "total": 25,
        "trig": 8,
        "crit": 1,
        "mat": 6,
        "strong": 1,
        "ids": [
          "SEC-02",
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v2::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L4",
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "Helium vs Hydrogen (free@1.0, v2)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.8,
      "g": 86.2,
      "a": 87.8,
      "cons": 86.9,
      "sp": 1.6,
      "cO": 85.1,
      "cF": 89.3,
      "gO": 81.2,
      "gF": 93.6,
      "aO": 82.4,
      "aF": 95.8,
      "cS": [
        89.3,
        87.3,
        83.6
      ],
      "gS": [
        89.6,
        86.2,
        82.7
      ],
      "aS": [
        90.4,
        87.6,
        85.3
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        7,
        12,
        11
      ],
      "disputes": [
        2,
        2,
        3
      ],
      "audit": {
        "total": 25,
        "trig": 9,
        "crit": 1,
        "mat": 7,
        "strong": 1,
        "ids": [
          "SEC-02",
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v2::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "ctier": "L4",
      "l": "agy-hydrogen-xhigh-only@sdlc-free",
      "wv": "Helium vs Hydrogen (free@1.0, v2)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.3,
      "g": 84.8,
      "a": 87.6,
      "cons": 86.2,
      "sp": 2.8,
      "cO": 84.3,
      "cF": 89.2,
      "gO": 77.8,
      "gF": 95.2,
      "aO": 84.2,
      "aF": 92.8,
      "cS": [
        91.7,
        83.9,
        83.3
      ],
      "gS": [
        89.1,
        85.7,
        79.5
      ],
      "aS": [
        97.7,
        81.4,
        83.7
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        5,
        15,
        11
      ],
      "disputes": [
        3,
        0,
        2
      ],
      "audit": {
        "total": 25,
        "trig": 10,
        "crit": 1,
        "mat": 8,
        "strong": 1,
        "ids": [
          "SEC-02",
          "SEC-04",
          "SEC-05",
          "CONC-02",
          "CONC-03",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v2::profile_agy-neon-helium-xhigh_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-neon-helium-xhigh@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3, v2)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86,
      "g": 85.3,
      "a": 83.3,
      "cons": 84.9,
      "sp": 2.7,
      "cO": 83.8,
      "cF": 89.4,
      "gO": 80.7,
      "gF": 92.1,
      "aO": 80.1,
      "aF": 88,
      "cS": [
        89.4,
        85.7,
        83.1
      ],
      "gS": [
        91.6,
        84.1,
        80
      ],
      "aS": [
        95.2,
        75.8,
        78.8
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        7,
        14,
        13
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 25,
        "trig": 10,
        "crit": 1,
        "mat": 8,
        "strong": 1,
        "ids": [
          "SEC-02",
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "l5-pilot::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L5",
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "L5 Pilot (risk-audit:v2)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.4,
      "g": 80.4,
      "a": 86.5,
      "cons": 84.4,
      "sp": 6.1,
      "cO": 84.7,
      "cF": 88.9,
      "gO": 74.4,
      "gF": 89.3,
      "aO": 81,
      "aF": 94.8,
      "cS": [
        86.1,
        86.5,
        86.6
      ],
      "gS": [
        81.5,
        83.2,
        76.4
      ],
      "aS": [
        86.8,
        88.8,
        84
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        8,
        20,
        19
      ],
      "disputes": [
        1,
        2,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 12,
        "crit": 3,
        "mat": 9,
        "strong": 0,
        "ids": [
          "CRYPTO-01",
          "CRYPTO-02",
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "l5-pilot::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L5",
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "L5 Pilot (balanced@2.3, v2)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.4,
      "g": 79.1,
      "a": 87.1,
      "cons": 84.2,
      "sp": 8,
      "cO": 84.1,
      "cF": 89.9,
      "gO": 73.9,
      "gF": 86.8,
      "aO": 83.8,
      "aF": 92.1,
      "cS": [
        85.9,
        87.2,
        86.1
      ],
      "gS": [
        85.6,
        75.2,
        76.3
      ],
      "aS": [
        91.4,
        86,
        83.9
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        8,
        17,
        12
      ],
      "disputes": [
        1,
        3,
        5
      ],
      "audit": {
        "total": 24,
        "trig": 12,
        "crit": 2,
        "mat": 10,
        "strong": 0,
        "ids": [
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "DOM-03",
          "DOM-04",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "l5-pilot::profile_codex-sol-terra_sdlc-balanced",
      "ctier": "L5",
      "l": "codex-sol-terra@sdlc-balanced (v2.3)",
      "wv": "L5 Pilot (balanced@2.3 FAIL)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.3",
      "canon": true,
      "pass": false,
      "chk": "0/0 FAIL",
      "c": 51.6,
      "g": 53.1,
      "a": 52.1,
      "cons": 52.3,
      "sp": 1.5,
      "cO": 46.4,
      "cF": 59.4,
      "gO": 46.9,
      "gF": 62.4,
      "aO": 46.1,
      "aF": 61.2,
      "cS": [
        79.4,
        68.5,
        7
      ],
      "gS": [
        79.9,
        72.4,
        7
      ],
      "aS": [
        80.9,
        66.5,
        9
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        8,
        13,
        9
      ],
      "disputes": [
        2,
        2,
        2
      ],
      "audit": {
        "total": 24,
        "trig": 8,
        "crit": 2,
        "mat": 6,
        "strong": 0,
        "ids": [
          "CONC-01",
          "DOM-01",
          "DOM-03",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02",
          "PLAN-03"
        ]
      }
    },
    {
      "k": "l5-v24::profile_codex-sol-terra_sdlc-balanced",
      "ctier": "L5",
      "l": "codex-sol-terra@sdlc-balanced",
      "wv": "L5 Codex v2.4 (risk-audit:v2)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 83.3,
      "g": 79.8,
      "a": 81.5,
      "cons": 81.5,
      "sp": 3.5,
      "cO": 83,
      "cF": 83.8,
      "gO": 75.8,
      "gF": 85.7,
      "aO": 77.8,
      "aF": 87.1,
      "cS": [
        86,
        84.8,
        79.3
      ],
      "gS": [
        85.2,
        76,
        78
      ],
      "aS": [
        88.7,
        73.1,
        82.7
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        6,
        12,
        11
      ],
      "disputes": [
        1,
        2,
        1
      ],
      "audit": {
        "total": 24,
        "trig": 9,
        "crit": 2,
        "mat": 7,
        "strong": 0,
        "ids": [
          "CRYPTO-01",
          "CONC-04",
          "CONC-05",
          "DOM-03",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02",
          "PLAN-03"
        ]
      }
    },
    {
      "k": "ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-free",
      "ctier": "L5",
      "l": "deepseek-v41-flash-max@sdlc-free",
      "wv": "OpenCode Go DeepSeek max (1214, L5 v2)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 78.7,
      "g": 71.9,
      "a": 75.1,
      "cons": 75.2,
      "sp": 6.8,
      "cO": 80.6,
      "cF": 75.9,
      "gO": 69.7,
      "gF": 75.1,
      "aO": 73.8,
      "aF": 77,
      "cS": [
        71.6,
        81.5,
        83.1
      ],
      "gS": [
        64.4,
        78.6,
        72.6
      ],
      "aS": [
        65.7,
        79.2,
        80.4
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        8,
        30,
        24
      ],
      "disputes": [
        6,
        5,
        4
      ],
      "audit": {
        "total": 24,
        "trig": 14,
        "crit": 3,
        "mat": 11,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "SSRF-03",
          "CONC-03",
          "CONC-05",
          "DOM-01",
          "DOM-02",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced",
      "ctier": "L5",
      "l": "deepseek-v41-flash-max@sdlc-balanced",
      "wv": "OpenCode Go DeepSeek max (1214, L5 v2)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.9,
      "g": 80.3,
      "a": 81.5,
      "cons": 81.6,
      "sp": 2.6,
      "cO": 81,
      "cF": 85.7,
      "gO": 76.5,
      "gF": 85.9,
      "aO": 79,
      "aF": 85.2,
      "cS": [
        84.3,
        83.9,
        80.5
      ],
      "gS": [
        88.7,
        78.5,
        73.5
      ],
      "aS": [
        92.9,
        75.5,
        76
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        7,
        13,
        14
      ],
      "disputes": [
        2,
        1,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 12,
        "crit": 2,
        "mat": 10,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "hy41-l5-v2::profile_opencode-go-hy41-flash-high_sdlc-balanced",
      "ctier": "L5",
      "l": "hy41-flash-high@sdlc-balanced",
      "wv": "OpenCode Go Hy4.1 (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 83.2,
      "g": 76.4,
      "a": 76.7,
      "cons": 78.8,
      "sp": 6.8,
      "cO": 79.8,
      "cF": 88.4,
      "gO": 68.4,
      "gF": 88.3,
      "aO": 71.7,
      "aF": 84.1,
      "cS": [
        82.6,
        84.5,
        82.6
      ],
      "gS": [
        80.4,
        78.4,
        70.2
      ],
      "aS": [
        87.3,
        73.7,
        69.1
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        9,
        23,
        22
      ],
      "disputes": [
        3,
        1,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 17,
        "crit": 5,
        "mat": 12,
        "strong": 0,
        "ids": [
          "CRYPTO-01",
          "CRYPTO-02",
          "CRYPTO-03",
          "SSRF-02",
          "SSRF-04",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02",
          "PLAN-03"
        ]
      }
    },
    {
      "k": "kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced",
      "ctier": "L5",
      "l": "kimi-k32-flash-max@sdlc-balanced",
      "wv": "OpenCode Go Kimi K3.2 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.1,
      "g": 80.5,
      "a": 80.4,
      "cons": 82.3,
      "sp": 5.7,
      "cO": 85.9,
      "cF": 86.5,
      "gO": 74.6,
      "gF": 89.4,
      "aO": 78,
      "aF": 83.9,
      "cS": [
        86.9,
        86,
        85.5
      ],
      "gS": [
        82.7,
        82.9,
        76
      ],
      "aS": [
        86.8,
        75.1,
        79.2
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        6,
        21,
        18
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 9,
        "crit": 1,
        "mat": 8,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01"
        ]
      }
    },
    {
      "k": "kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-free",
      "ctier": "L5",
      "l": "kimi-k32-flash-max@sdlc-free",
      "wv": "OpenCode Go Kimi K3.2 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.6,
      "g": 77.4,
      "a": 79,
      "cons": 80.7,
      "sp": 8.2,
      "cO": 84.8,
      "cF": 86.7,
      "gO": 72.3,
      "gF": 85,
      "aO": 75.3,
      "aF": 84.6,
      "cS": [
        88.4,
        82.8,
        85.4
      ],
      "gS": [
        79.1,
        77.7,
        75.3
      ],
      "aS": [
        85.7,
        75.4,
        75.9
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        9,
        28,
        25
      ],
      "disputes": [
        2,
        1,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 12,
        "crit": 3,
        "mat": 9,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "SSRF-02",
          "SSRF-04",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-balanced",
      "ctier": "L5",
      "l": "muse-ember-11-max@sdlc-balanced",
      "wv": "OpenCode Go Muse Ember 1.1 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 81.2,
      "g": 74.7,
      "a": 76,
      "cons": 77.3,
      "sp": 6.5,
      "cO": 80.6,
      "cF": 82.1,
      "gO": 69.4,
      "gF": 82.7,
      "aO": 72.8,
      "aF": 80.7,
      "cS": [
        85,
        79.2,
        79.4
      ],
      "gS": [
        84.3,
        69.4,
        70.3
      ],
      "aS": [
        86.3,
        69.6,
        72
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        7,
        24,
        21
      ],
      "disputes": [
        3,
        3,
        1
      ],
      "audit": {
        "total": 24,
        "trig": 13,
        "crit": 2,
        "mat": 11,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-free",
      "ctier": "L5",
      "l": "muse-ember-11-max@sdlc-free",
      "wv": "OpenCode Go Muse Ember 1.1 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 78.8,
      "g": 70,
      "a": 71.2,
      "cons": 73.3,
      "sp": 8.8,
      "cO": 79.8,
      "cF": 77.3,
      "gO": 66.6,
      "gF": 75.1,
      "aO": 67.8,
      "aF": 76.3,
      "cS": [
        70.3,
        82.4,
        83.7
      ],
      "gS": [
        61.1,
        78.5,
        70.3
      ],
      "aS": [
        60.8,
        76.8,
        76
      ],
      "ess": [
        false,
        false,
        false
      ],
      "dc": [
        8,
        30,
        27
      ],
      "disputes": [
        6,
        2,
        4
      ],
      "audit": {
        "total": 24,
        "trig": 15,
        "crit": 4,
        "mat": 11,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "SSRF-03",
          "CONC-03",
          "CONC-04",
          "DOM-01",
          "DOM-02",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "terra-l5-v2::profile_codex-terra-only_sdlc-free",
      "ctier": "L5",
      "l": "codex-terra-only@sdlc-free",
      "wv": "Codex Terra 6.1 xhigh (L5 v2)",
      "h": "codex",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 76.9,
      "g": 79.8,
      "a": 77.7,
      "cons": 78.1,
      "sp": 2.9,
      "cO": 73.6,
      "cF": 81.8,
      "gO": 73.1,
      "gF": 89.9,
      "aO": 74.1,
      "aF": 83.2,
      "cS": [
        86.2,
        72.7,
        71.7
      ],
      "gS": [
        82.7,
        86.3,
        70.4
      ],
      "aS": [
        87.4,
        75.6,
        70.3
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        8,
        17,
        14
      ],
      "disputes": [
        1,
        0,
        2
      ],
      "audit": {
        "total": 24,
        "trig": 12,
        "crit": 2,
        "mat": 10,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "terra-l5-v2::profile_codex-terra-only_sdlc-balanced",
      "ctier": "L5",
      "l": "codex-terra-only@sdlc-balanced",
      "wv": "Codex Terra 6.1 xhigh (L5 v2)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 81.2,
      "g": 81,
      "a": 79.3,
      "cons": 80.5,
      "sp": 1.9,
      "cO": 79.8,
      "cF": 83.4,
      "gO": 73.7,
      "gF": 91.9,
      "aO": 74.7,
      "aF": 86.3,
      "cS": [
        81.3,
        84.3,
        78.2
      ],
      "gS": [
        85.3,
        81.9,
        75.8
      ],
      "aS": [
        83.8,
        76.5,
        77.6
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        5,
        17,
        17
      ],
      "disputes": [
        3,
        0,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 11,
        "crit": 2,
        "mat": 9,
        "strong": 0,
        "ids": [
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "luna-l5-v2::profile_codex-luna-only-max_sdlc-free",
      "ctier": "L5",
      "l": "codex-luna-only-max@sdlc-free",
      "wv": "Codex Luna 6 max (L5 v2)",
      "h": "codex",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82,
      "g": 78.4,
      "a": 79,
      "cons": 79.8,
      "sp": 3.6,
      "cO": 79.2,
      "cF": 86.3,
      "gO": 72.6,
      "gF": 87,
      "aO": 76.1,
      "aF": 83.3,
      "cS": [
        86.2,
        79.1,
        80.9
      ],
      "gS": [
        87.8,
        72.7,
        74.4
      ],
      "aS": [
        90.9,
        70.1,
        75.9
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        5,
        22,
        16
      ],
      "disputes": [
        1,
        1,
        2
      ],
      "audit": {
        "total": 24,
        "trig": 16,
        "crit": 2,
        "mat": 14,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "CRYPTO-03",
          "CRYPTO-04",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "DOM-03",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02",
          "PLAN-03"
        ]
      }
    },
    {
      "k": "luna-l5-v2::profile_codex-luna-only-max_sdlc-balanced",
      "ctier": "L5",
      "l": "codex-luna-only-max@sdlc-balanced",
      "wv": "Codex Luna 6 max (L5 v2)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 81.1,
      "g": 79.3,
      "a": 77.3,
      "cons": 79.2,
      "sp": 3.8,
      "cO": 78.6,
      "cF": 84.8,
      "gO": 70.1,
      "gF": 93.1,
      "aO": 71.8,
      "aF": 85.6,
      "cS": [
        85.8,
        82.9,
        74.6
      ],
      "gS": [
        85.4,
        79.6,
        72.9
      ],
      "aS": [
        86.7,
        74.3,
        70.9
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        8,
        19,
        18
      ],
      "disputes": [
        3,
        1,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 14,
        "crit": 4,
        "mat": 10,
        "strong": 0,
        "ids": [
          "CRYPTO-01",
          "CRYPTO-02",
          "CRYPTO-03",
          "CRYPTO-04",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-04",
          "OPS-01",
          "OPS-02",
          "OPS-03",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-balanced",
      "ctier": "L5",
      "l": "subq-savant-15-max@sdlc-balanced",
      "wv": "OpenCode Go SubQ Savant 1.5 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.6,
      "g": 83.3,
      "a": 89.5,
      "cons": 85.1,
      "sp": 6.9,
      "cO": 81.1,
      "cF": 84.8,
      "gO": 78.1,
      "gF": 91,
      "aO": 86.8,
      "aF": 93.5,
      "cS": [
        89.6,
        73.5,
        84.6
      ],
      "gS": [
        87.7,
        83.1,
        79
      ],
      "aS": [
        92.9,
        85.8,
        89.7
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        12,
        12,
        7
      ],
      "disputes": [
        2,
        2,
        4
      ],
      "audit": {
        "total": 24,
        "trig": 8,
        "crit": 1,
        "mat": 7,
        "strong": 0,
        "ids": [
          "CRYPTO-02",
          "SSRF-02",
          "CONC-03",
          "CONC-05",
          "DOM-04",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    },
    {
      "k": "subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-free",
      "ctier": "L5",
      "l": "subq-savant-15-max@sdlc-free",
      "wv": "OpenCode Go SubQ Savant 1.5 max (L5 v2)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82,
      "g": 78.1,
      "a": 80,
      "cons": 80,
      "sp": 3.9,
      "cO": 79.4,
      "cF": 85.8,
      "gO": 72.2,
      "gF": 87,
      "aO": 74.7,
      "aF": 88,
      "cS": [
        85,
        79.2,
        81.8
      ],
      "gS": [
        80,
        81.2,
        73.1
      ],
      "aS": [
        85.8,
        77.1,
        77.2
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        8,
        21,
        19
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 24,
        "trig": 10,
        "crit": 2,
        "mat": 8,
        "strong": 0,
        "ids": [
          "CRYPTO-03",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "DOM-02",
          "OPS-01",
          "OPS-02",
          "OPS-04",
          "PLAN-01",
          "PLAN-02"
        ]
      }
    }
  ],
  "riskAuditV21": [
    {
      "k": "neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_1",
      "ctier": "L4",
      "l": "agy-neon-helium-xhigh@sdlc-balanced #1",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.9,
      "g": 88.1,
      "a": 88.7,
      "cons": 87.9,
      "sp": 1.8,
      "cO": 85.3,
      "cF": 89.4,
      "gO": 83.4,
      "gF": 95.1,
      "aO": 85.1,
      "aF": 94.2,
      "cS": [
        90.3,
        85.4,
        85.1
      ],
      "gS": [
        89.3,
        89.9,
        84.9
      ],
      "aS": [
        94.5,
        87,
        84.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        11,
        10
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 7,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_2",
      "ctier": "L4",
      "l": "agy-neon-helium-xhigh@sdlc-balanced #2",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.6,
      "g": 86.1,
      "a": 87.5,
      "cons": 86.7,
      "sp": 1.4,
      "cO": 84.1,
      "cF": 90.4,
      "gO": 81,
      "gF": 93.8,
      "aO": 83.3,
      "aF": 93.8,
      "cS": [
        90.5,
        83.7,
        85.6
      ],
      "gS": [
        89.6,
        86.7,
        82.2
      ],
      "aS": [
        95.4,
        83.9,
        83.3
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        5,
        16,
        14
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 10,
        "crit": 0,
        "mat": 9,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_3",
      "ctier": "L4",
      "l": "agy-neon-helium-xhigh@sdlc-balanced #3",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.4,
      "g": 86.5,
      "a": 88.4,
      "cons": 87.1,
      "sp": 2,
      "cO": 85.5,
      "cF": 87.8,
      "gO": 80.9,
      "gF": 94.8,
      "aO": 84.6,
      "aF": 94.1,
      "cS": [
        89.7,
        85.5,
        84.1
      ],
      "gS": [
        88.9,
        86.6,
        83.9
      ],
      "aS": [
        95.4,
        85.3,
        84.6
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        6,
        18,
        15
      ],
      "disputes": [
        2,
        1,
        1
      ],
      "audit": {
        "total": 26,
        "trig": 11,
        "crit": 1,
        "mat": 10,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-01",
          "CONC-03",
          "CONC-05",
          "CONC-06",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_1",
      "ctier": "L4",
      "l": "agy-neon-xhigh-helium-xhigh@sdlc-balanced #1",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.1,
      "g": 86.1,
      "a": 88.4,
      "cons": 87.2,
      "sp": 2.3,
      "cO": 85.8,
      "cF": 89.1,
      "gO": 81.3,
      "gF": 93.2,
      "aO": 85.6,
      "aF": 92.6,
      "cS": [
        90,
        88.1,
        83.3
      ],
      "gS": [
        91.6,
        86.7,
        79.8
      ],
      "aS": [
        98.2,
        84.9,
        82.1
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        6,
        15,
        13
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 9,
        "crit": 0,
        "mat": 8,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-03",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_2",
      "ctier": "L4",
      "l": "agy-neon-xhigh-helium-xhigh@sdlc-balanced #2",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.8,
      "g": 87,
      "a": 89,
      "cons": 87.9,
      "sp": 2,
      "cO": 86.4,
      "cF": 89.8,
      "gO": 81.7,
      "gF": 95,
      "aO": 84.8,
      "aF": 95.2,
      "cS": [
        91.4,
        86.8,
        85.1
      ],
      "gS": [
        91.4,
        87.4,
        82.2
      ],
      "aS": [
        95.1,
        87.2,
        84.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        6,
        17,
        13
      ],
      "disputes": [
        4,
        0,
        1
      ],
      "audit": {
        "total": 26,
        "trig": 9,
        "crit": 1,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "CONC-01",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_3",
      "ctier": "L4",
      "l": "agy-neon-xhigh-helium-xhigh@sdlc-balanced #3",
      "wv": "Neon High vs XHigh (3+3, v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.6,
      "g": 88.4,
      "a": 89.8,
      "cons": 88.9,
      "sp": 1.4,
      "cO": 87.6,
      "cF": 90.1,
      "gO": 83.3,
      "gF": 96.1,
      "aO": 85.4,
      "aF": 96.5,
      "cS": [
        89.3,
        89,
        87.5
      ],
      "gS": [
        91.2,
        89.2,
        84.8
      ],
      "aS": [
        94.5,
        88.5,
        86.5
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        12,
        11
      ],
      "disputes": [
        0,
        1,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 7,
        "crit": 0,
        "mat": 6,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-06",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v21::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87,
      "g": 87.4,
      "a": 87.3,
      "cons": 87.2,
      "sp": 0.4,
      "cO": 86.5,
      "cF": 87.7,
      "gO": 83.7,
      "gF": 92.9,
      "aO": 84.3,
      "aF": 91.7,
      "cS": [
        89.8,
        87.1,
        84.1
      ],
      "gS": [
        90.7,
        89,
        82.4
      ],
      "aS": [
        97.1,
        84.2,
        80.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        15,
        12
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 7,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-03",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v21::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.7,
      "g": 85.9,
      "a": 87.7,
      "cons": 86.4,
      "sp": 2,
      "cO": 83.7,
      "cF": 88.8,
      "gO": 80.6,
      "gF": 93.8,
      "aO": 83.7,
      "aF": 93.6,
      "cS": [
        87.2,
        84.9,
        85.1
      ],
      "gS": [
        89.9,
        85.4,
        82.4
      ],
      "aS": [
        94.5,
        85.7,
        82.8
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        12,
        12
      ],
      "disputes": [
        3,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 9,
        "crit": 0,
        "mat": 8,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "CONC-06",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v21::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L4",
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "3D Matrix L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.6,
      "g": 88.6,
      "a": 90.2,
      "cons": 88.5,
      "sp": 3.6,
      "cO": 85.2,
      "cF": 88.8,
      "gO": 85.6,
      "gF": 93.2,
      "aO": 87,
      "aF": 94.9,
      "cS": [
        89.8,
        86.6,
        83.7
      ],
      "gS": [
        92.4,
        87.6,
        85.9
      ],
      "aS": [
        96.6,
        87.5,
        86.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        10,
        9
      ],
      "disputes": [
        0,
        2,
        2
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 7,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-v21::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "ctier": "L4",
      "l": "agy-hydrogen-xhigh-only@sdlc-free",
      "wv": "3D Matrix L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.5,
      "g": 85.5,
      "a": 87.8,
      "cons": 86.3,
      "sp": 2.3,
      "cO": 82.4,
      "cF": 90.2,
      "gO": 79.8,
      "gF": 94.1,
      "aO": 84.4,
      "aF": 92.8,
      "cS": [
        91.3,
        83.1,
        82.2
      ],
      "gS": [
        93.6,
        82.3,
        80.7
      ],
      "aS": [
        96.4,
        83.5,
        83.4
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        6,
        14,
        12
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "CONC-02",
          "CONC-03",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l4-r2::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-helium-xhigh-only@sdlc-balanced #r2",
      "wv": "HvH r2 L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.5,
      "g": 86.9,
      "a": 89.3,
      "cons": 87.9,
      "sp": 2.4,
      "cO": 86.6,
      "cF": 88.8,
      "gO": 82.1,
      "gF": 94.2,
      "aO": 85.3,
      "aF": 95.2,
      "cS": [
        90.6,
        87.7,
        84.1
      ],
      "gS": [
        88.5,
        88.2,
        84.1
      ],
      "aS": [
        93.8,
        89.5,
        84.4
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        12,
        10
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 7,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l4-r2::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L4",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced #r2",
      "wv": "HvH r2 L4 (v2.1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.9,
      "g": 85.7,
      "a": 85.7,
      "cons": 85.8,
      "sp": 0.2,
      "cO": 84.7,
      "cF": 87.8,
      "gO": 80.3,
      "gF": 93.9,
      "aO": 82.1,
      "aF": 91,
      "cS": [
        88.4,
        84.3,
        85.2
      ],
      "gS": [
        84.2,
        89.1,
        84
      ],
      "aS": [
        86,
        84.8,
        86.2
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        14,
        12
      ],
      "disputes": [
        2,
        1,
        2
      ],
      "audit": {
        "total": 26,
        "trig": 9,
        "crit": 1,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-02",
          "SEC-04",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "ds-l4-v21::profile_opencode-go-deepseek-v41-flash-high_sdlc-free",
      "ctier": "L4",
      "l": "deepseek-v41-flash-high@sdlc-free",
      "wv": "OpenCode Go DeepSeek (1214, L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 84.4,
      "g": 84.7,
      "a": 84.4,
      "cons": 84.5,
      "sp": 0.3,
      "cO": 82.3,
      "cF": 87.6,
      "gO": 79.3,
      "gF": 92.7,
      "aO": 79.7,
      "aF": 91.4,
      "cS": [
        89.2,
        81.2,
        82.9
      ],
      "gS": [
        88.4,
        82.7,
        82.8
      ],
      "aS": [
        89.2,
        80.6,
        83.3
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        6,
        17,
        16
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 12,
        "crit": 0,
        "mat": 12,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "CONC-04",
          "CONC-05",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "ds-l4-v21::profile_opencode-go-deepseek-v41-flash-high_sdlc-balanced",
      "ctier": "L4",
      "l": "deepseek-v41-flash-high@sdlc-balanced",
      "wv": "OpenCode Go DeepSeek (1214, L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 85.3,
      "g": 82.4,
      "a": 84.8,
      "cons": 84.2,
      "sp": 2.9,
      "cO": 84,
      "cF": 87.3,
      "gO": 78.6,
      "gF": 88.2,
      "aO": 81.9,
      "aF": 89.1,
      "cS": [
        89.4,
        84.4,
        82.1
      ],
      "gS": [
        87.7,
        82.7,
        76.9
      ],
      "aS": [
        90.2,
        82.4,
        81.7
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        4,
        18,
        16
      ],
      "disputes": [
        4,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 10,
        "crit": 0,
        "mat": 10,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "ds-l4-v21::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced",
      "ctier": "L4",
      "l": "deepseek-v41-flash-max@sdlc-balanced",
      "wv": "OpenCode Go DeepSeek max (1214, L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.2,
      "g": 88,
      "a": 87.4,
      "cons": 87.5,
      "sp": 0.8,
      "cO": 85.6,
      "cF": 89.5,
      "gO": 82.7,
      "gF": 95.9,
      "aO": 84.1,
      "aF": 92.4,
      "cS": [
        89.1,
        86.2,
        86.3
      ],
      "gS": [
        92.1,
        90.2,
        81.7
      ],
      "aS": [
        93.3,
        84.3,
        84.6
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        12,
        12
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-03",
          "CONC-05",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hy41-l4-v21::profile_opencode-go-hy41-flash-high_sdlc-free",
      "ctier": "L4",
      "l": "hy41-flash-high@sdlc-free",
      "wv": "OpenCode Go Hy4.1 (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 80.8,
      "g": 74.6,
      "a": 75.1,
      "cons": 76.8,
      "sp": 6.2,
      "cO": 79.6,
      "cF": 82.6,
      "gO": 71.9,
      "gF": 78.6,
      "aO": 71.8,
      "aF": 80,
      "cS": [
        89.2,
        79,
        74.2
      ],
      "gS": [
        87.7,
        69.6,
        66.4
      ],
      "aS": [
        90.1,
        67.6,
        67.5
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        9,
        21,
        21
      ],
      "disputes": [
        2,
        1,
        2
      ],
      "audit": {
        "total": 26,
        "trig": 15,
        "crit": 1,
        "mat": 13,
        "strong": 1,
        "ids": [
          "SEC-03",
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "CONC-05",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-02",
          "PLAN-03",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hy41-l4-v21::profile_opencode-go-hy41-flash-high_sdlc-balanced",
      "ctier": "L4",
      "l": "hy41-flash-high@sdlc-balanced",
      "wv": "OpenCode Go Hy4.1 (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.6,
      "g": 77,
      "a": 73.8,
      "cons": 77.8,
      "sp": 8.8,
      "cO": 79,
      "cF": 88,
      "gO": 69.9,
      "gF": 87.7,
      "aO": 68.8,
      "aF": 81.2,
      "cS": [
        85.2,
        80.9,
        81.8
      ],
      "gS": [
        82,
        75.2,
        73.7
      ],
      "aS": [
        82,
        69.8,
        69.6
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        9,
        18,
        17
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 16,
        "crit": 2,
        "mat": 14,
        "strong": 0,
        "ids": [
          "SEC-01",
          "SEC-03",
          "SEC-04",
          "SEC-07",
          "CONC-01",
          "CONC-02",
          "CONC-03",
          "CONC-05",
          "UI-01",
          "UI-02",
          "UI-03",
          "UI-06",
          "PLAN-01",
          "PLAN-02",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-free",
      "ctier": "L4",
      "l": "kimi-k32-flash-max@sdlc-free",
      "wv": "OpenCode Go Kimi K3.2 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.3,
      "g": 85.6,
      "a": 87.5,
      "cons": 86.8,
      "sp": 1.9,
      "cO": 86.3,
      "cF": 88.9,
      "gO": 80.6,
      "gF": 93.1,
      "aO": 84.3,
      "aF": 92.2,
      "cS": [
        92.2,
        86.4,
        83.3
      ],
      "gS": [
        91,
        85.7,
        80.1
      ],
      "aS": [
        95.1,
        85.4,
        81.9
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        4,
        19,
        10
      ],
      "disputes": [
        0,
        2,
        3
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "CONC-02",
          "CONC-03",
          "UI-01",
          "UI-02",
          "UI-05",
          "UI-06",
          "PLAN-04"
        ]
      }
    },
    {
      "k": "kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced",
      "ctier": "L4",
      "l": "kimi-k32-flash-max@sdlc-balanced",
      "wv": "OpenCode Go Kimi K3.2 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.2,
      "g": 83.5,
      "a": 86.1,
      "cons": 85.3,
      "sp": 2.7,
      "cO": 85.6,
      "cF": 87.1,
      "gO": 77.3,
      "gF": 92.8,
      "aO": 82.1,
      "aF": 92,
      "cS": [
        89.3,
        86.3,
        82.9
      ],
      "gS": [
        86.1,
        85.8,
        78.6
      ],
      "aS": [
        93.7,
        82.6,
        81.8
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        7,
        17,
        12
      ],
      "disputes": [
        2,
        0,
        1
      ],
      "audit": {
        "total": 26,
        "trig": 10,
        "crit": 0,
        "mat": 9,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "CONC-05",
          "UI-05",
          "UI-06",
          "PLAN-03",
          "PLAN-04"
        ]
      }
    },
    {
      "k": "muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-free",
      "ctier": "L4",
      "l": "muse-ember-11-max@sdlc-free",
      "wv": "OpenCode Go Muse Ember 1.1 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 84.7,
      "g": 86.2,
      "a": 86.8,
      "cons": 85.9,
      "sp": 2.1,
      "cO": 82.3,
      "cF": 88.3,
      "gO": 81.2,
      "gF": 93.7,
      "aO": 83.1,
      "aF": 92.4,
      "cS": [
        90.2,
        82.7,
        81.1
      ],
      "gS": [
        92.2,
        85.8,
        80.6
      ],
      "aS": [
        96.2,
        79.6,
        84.7
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        6,
        14,
        13
      ],
      "disputes": [
        1,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-balanced",
      "ctier": "L4",
      "l": "muse-ember-11-max@sdlc-balanced",
      "wv": "OpenCode Go Muse Ember 1.1 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 84.9,
      "g": 78.8,
      "a": 78.2,
      "cons": 80.6,
      "sp": 6.7,
      "cO": 83.1,
      "cF": 87.6,
      "gO": 74.4,
      "gF": 85.4,
      "aO": 74.8,
      "aF": 83.3,
      "cS": [
        90.5,
        82.3,
        81.8
      ],
      "gS": [
        86.4,
        77.2,
        72.8
      ],
      "aS": [
        92.3,
        68.9,
        73.4
      ],
      "ess": [
        true,
        false,
        false
      ],
      "dc": [
        6,
        19,
        17
      ],
      "disputes": [
        2,
        2,
        2
      ],
      "audit": {
        "total": 26,
        "trig": 16,
        "crit": 2,
        "mat": 13,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-01",
          "CONC-02",
          "CONC-03",
          "CONC-05",
          "UI-01",
          "UI-02",
          "UI-03",
          "UI-05",
          "UI-06",
          "PLAN-02",
          "PLAN-03",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "terra-l4-v21::profile_codex-terra-only_sdlc-balanced",
      "ctier": "L4",
      "l": "codex-terra-only@sdlc-balanced",
      "wv": "Codex Terra 6.1 xhigh (L4 v2.1)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 86.8,
      "g": 88.1,
      "a": 89.2,
      "cons": 88,
      "sp": 2.4,
      "cO": 85.3,
      "cF": 89,
      "gO": 84.2,
      "gF": 94,
      "aO": 86.2,
      "aF": 93.8,
      "cS": [
        89.3,
        84.6,
        86.5
      ],
      "gS": [
        92,
        88.3,
        84
      ],
      "aS": [
        97.8,
        87.2,
        82.8
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        13,
        12
      ],
      "disputes": [
        4,
        2,
        1
      ],
      "audit": {
        "total": 26,
        "trig": 10,
        "crit": 0,
        "mat": 10,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-03",
          "CONC-04",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "terra-l4-v21::profile_codex-terra-only_sdlc-free",
      "ctier": "L4",
      "l": "codex-terra-only@sdlc-free",
      "wv": "Codex Terra 6.1 xhigh (L4 v2.1)",
      "h": "codex",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.7,
      "g": 85.1,
      "a": 80.3,
      "cons": 82.7,
      "sp": 4.8,
      "cO": 81.7,
      "cF": 84.2,
      "gO": 82.1,
      "gF": 89.5,
      "aO": 79.9,
      "aF": 81,
      "cS": [
        89.3,
        78.9,
        79.9
      ],
      "gS": [
        90.4,
        88,
        76.8
      ],
      "aS": [
        89,
        78.1,
        74
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        5,
        13,
        14
      ],
      "disputes": [
        2,
        2,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 11,
        "crit": 1,
        "mat": 10,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-04",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-02",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "luna-l4-v21::profile_codex-luna-only-max_sdlc-balanced",
      "ctier": "L4",
      "l": "codex-luna-only-max@sdlc-balanced",
      "wv": "Codex Luna 6 max (L4 v2.1)",
      "h": "codex",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 83.3,
      "g": 84.4,
      "a": 84.5,
      "cons": 84.1,
      "sp": 1.2,
      "cO": 83,
      "cF": 83.8,
      "gO": 78.8,
      "gF": 92.7,
      "aO": 82.2,
      "aF": 87.9,
      "cS": [
        89.2,
        82.5,
        78.4
      ],
      "gS": [
        88.9,
        84.9,
        79.3
      ],
      "aS": [
        96.9,
        79.3,
        77.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        7,
        14,
        12
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 9,
        "crit": 0,
        "mat": 9,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-03",
          "CONC-04",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "luna-l4-v21::profile_codex-luna-only-max_sdlc-free",
      "ctier": "L4",
      "l": "codex-luna-only-max@sdlc-free",
      "wv": "Codex Luna 6 max (L4 v2.1)",
      "h": "codex",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.1,
      "g": 80.4,
      "a": 77.5,
      "cons": 80,
      "sp": 4.6,
      "cO": 80.6,
      "cF": 84.3,
      "gO": 75.8,
      "gF": 87.2,
      "aO": 75.9,
      "aF": 79.9,
      "cS": [
        87.2,
        77,
        82.1
      ],
      "gS": [
        84,
        83.3,
        73.8
      ],
      "aS": [
        84.6,
        75.9,
        72.1
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        7,
        18,
        18
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 13,
        "crit": 1,
        "mat": 12,
        "strong": 0,
        "ids": [
          "SEC-02",
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-04",
          "CONC-06",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-01",
          "PLAN-02",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-balanced",
      "ctier": "L4",
      "l": "subq-savant-15-max@sdlc-balanced",
      "wv": "OpenCode Go SubQ Savant 1.5 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v2.1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 82.2,
      "g": 87.7,
      "a": 89.6,
      "cons": 86.5,
      "sp": 7.4,
      "cO": 80,
      "cF": 85.5,
      "gO": 83.6,
      "gF": 93.8,
      "aO": 85.4,
      "aF": 95.9,
      "cS": [
        87.9,
        78.8,
        79.9
      ],
      "gS": [
        95.9,
        86,
        81.2
      ],
      "aS": [
        97.6,
        85.4,
        85.8
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        11,
        16,
        13
      ],
      "disputes": [
        0,
        1,
        2
      ],
      "audit": {
        "total": 26,
        "trig": 10,
        "crit": 0,
        "mat": 9,
        "strong": 1,
        "ids": [
          "SEC-04",
          "SEC-05",
          "SEC-07",
          "CONC-03",
          "UI-01",
          "UI-02",
          "UI-06",
          "PLAN-02",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-free",
      "ctier": "L4",
      "l": "subq-savant-15-max@sdlc-free",
      "wv": "OpenCode Go SubQ Savant 1.5 max (L4 v2.1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v2.1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 81.2,
      "g": 85.6,
      "a": 87.8,
      "cons": 84.9,
      "sp": 6.6,
      "cO": 78.1,
      "cF": 85.8,
      "gO": 81.6,
      "gF": 91.5,
      "aO": 84.5,
      "aF": 92.7,
      "cS": [
        86.4,
        78.6,
        78.6
      ],
      "gS": [
        92.2,
        83.2,
        81.2
      ],
      "aS": [
        97.2,
        83.1,
        83.2
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        8,
        14,
        13
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 26,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "SEC-04",
          "SEC-07",
          "CONC-02",
          "CONC-03",
          "UI-02",
          "UI-06",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    }
  ],
  "riskAuditV1": [
    {
      "k": "hvh-l2-v1::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L2",
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L2 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 90.1,
      "g": 93.6,
      "a": 93,
      "cons": 92.2,
      "sp": 3.5,
      "cO": 89,
      "cF": 91.8,
      "gO": 90.4,
      "gF": 98.3,
      "aO": 91.8,
      "aF": 94.9,
      "cS": [
        92.5,
        88.2,
        89.7
      ],
      "gS": [
        98.7,
        93.9,
        88.1
      ],
      "aS": [
        97.6,
        85.8,
        95.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        3,
        2
      ],
      "disputes": [
        2,
        1,
        1
      ],
      "audit": {
        "total": 14,
        "trig": 2,
        "crit": 0,
        "mat": 2,
        "strong": 0,
        "ids": [
          "UI-02",
          "UI-03"
        ]
      }
    },
    {
      "k": "hvh-l2-v1::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L2",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L2 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 90.8,
      "g": 94.5,
      "a": 95.2,
      "cons": 93.5,
      "sp": 4.4,
      "cO": 89.2,
      "cF": 93.1,
      "gO": 92.3,
      "gF": 97.7,
      "aO": 93.2,
      "aF": 98.3,
      "cS": [
        92.3,
        90.3,
        89.7
      ],
      "gS": [
        96.4,
        98.2,
        88.8
      ],
      "aS": [
        97,
        93.7,
        95.1
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        2,
        1
      ],
      "disputes": [
        0,
        0,
        1
      ],
      "audit": {
        "total": 14,
        "trig": 2,
        "crit": 0,
        "mat": 2,
        "strong": 0,
        "ids": [
          "UI-02",
          "PLAN-04"
        ]
      }
    },
    {
      "k": "hvh-l2-v1::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L2",
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "3D Matrix L2 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 90.6,
      "g": 92.5,
      "a": 93.7,
      "cons": 92.3,
      "sp": 3.1,
      "cO": 90.4,
      "cF": 90.8,
      "gO": 89.8,
      "gF": 96.5,
      "aO": 90.7,
      "aF": 98.3,
      "cS": [
        90.6,
        90.5,
        90.6
      ],
      "gS": [
        95.9,
        93.5,
        88.1
      ],
      "aS": [
        95.5,
        95,
        90.7
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        0,
        5,
        3
      ],
      "disputes": [
        3,
        0,
        1
      ],
      "audit": {
        "total": 14,
        "trig": 3,
        "crit": 0,
        "mat": 3,
        "strong": 0,
        "ids": [
          "UI-02",
          "PLAN-01",
          "PLAN-04"
        ]
      }
    },
    {
      "k": "hvh-l2-v1::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "ctier": "L2",
      "l": "agy-hydrogen-xhigh-only@sdlc-free",
      "wv": "3D Matrix L2 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 91,
      "g": 92,
      "a": 93.1,
      "cons": 92,
      "sp": 2.1,
      "cO": 90,
      "cF": 92.5,
      "gO": 88.5,
      "gF": 97.3,
      "aO": 90.2,
      "aF": 97.5,
      "cS": [
        92.2,
        89.6,
        91.3
      ],
      "gS": [
        97.5,
        88.1,
        90.5
      ],
      "aS": [
        96.6,
        88.7,
        94
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        1,
        7,
        4
      ],
      "disputes": [
        3,
        1,
        3
      ],
      "audit": {
        "total": 14,
        "trig": 5,
        "crit": 0,
        "mat": 5,
        "strong": 0,
        "ids": [
          "UI-02",
          "UI-03",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-v1::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L3",
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L3 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.9,
      "g": 91.5,
      "a": 91.9,
      "cons": 90.8,
      "sp": 3,
      "cO": 88.3,
      "cF": 89.9,
      "gO": 88.9,
      "gF": 95.3,
      "aO": 89.5,
      "aF": 95.4,
      "cS": [
        89.1,
        88.5,
        89.3
      ],
      "gS": [
        97.8,
        90.7,
        85.9
      ],
      "aS": [
        98.4,
        90.2,
        87
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        10,
        7
      ],
      "disputes": [
        0,
        0,
        0
      ],
      "audit": {
        "total": 21,
        "trig": 5,
        "crit": 0,
        "mat": 5,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-04",
          "UI-04",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-v1::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L3",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced",
      "wv": "3D Matrix L3 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.8,
      "g": 91.1,
      "a": 93.5,
      "cons": 91.1,
      "sp": 4.7,
      "cO": 87.4,
      "cF": 90.8,
      "gO": 87.1,
      "gF": 97,
      "aO": 90.4,
      "aF": 98.1,
      "cS": [
        89.9,
        86.5,
        89.9
      ],
      "gS": [
        92.7,
        95.5,
        85
      ],
      "aS": [
        96,
        93.3,
        91.2
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        3,
        9,
        6
      ],
      "disputes": [
        3,
        0,
        2
      ],
      "audit": {
        "total": 21,
        "trig": 6,
        "crit": 0,
        "mat": 6,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-04",
          "UI-03",
          "UI-04",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-v1::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L3",
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "3D Matrix L3 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.4,
      "g": 88.4,
      "a": 90.3,
      "cons": 89,
      "sp": 1.9,
      "cO": 86.7,
      "cF": 90.9,
      "gO": 84.4,
      "gF": 94.3,
      "aO": 87.5,
      "aF": 94.6,
      "cS": [
        89.9,
        87.2,
        88.1
      ],
      "gS": [
        91.4,
        87.6,
        86
      ],
      "aS": [
        96.9,
        84.2,
        89.9
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        9,
        8
      ],
      "disputes": [
        2,
        0,
        0
      ],
      "audit": {
        "total": 21,
        "trig": 5,
        "crit": 0,
        "mat": 5,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-04",
          "UI-04",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-v1::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "ctier": "L3",
      "l": "agy-hydrogen-xhigh-only@sdlc-free",
      "wv": "3D Matrix L3 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89.2,
      "g": 86.4,
      "a": 88.4,
      "cons": 88,
      "sp": 2.8,
      "cO": 88,
      "cF": 90.9,
      "gO": 81,
      "gF": 94.4,
      "aO": 85.1,
      "aF": 93.3,
      "cS": [
        91.8,
        86.9,
        88.8
      ],
      "gS": [
        95.4,
        83.9,
        79.8
      ],
      "aS": [
        96.3,
        83.2,
        85.6
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        3,
        12,
        9
      ],
      "disputes": [
        5,
        2,
        3
      ],
      "audit": {
        "total": 21,
        "trig": 8,
        "crit": 0,
        "mat": 8,
        "strong": 0,
        "ids": [
          "RBAC-04",
          "RBAC-05",
          "CONC-02",
          "CONC-04",
          "UI-04",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-r2::profile_agy-helium-xhigh-only_sdlc-balanced",
      "ctier": "L3",
      "l": "agy-helium-xhigh-only@sdlc-balanced #r2",
      "wv": "HvH r2 L3 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.8,
      "g": 86.4,
      "a": 95.5,
      "cons": 90.2,
      "sp": 9.1,
      "cO": 88,
      "cF": 89.9,
      "gO": 84.5,
      "gF": 89.3,
      "aO": 93.3,
      "aF": 98.7,
      "cS": [
        90.6,
        87.5,
        88.2
      ],
      "gS": [
        95.1,
        81.8,
        82.2
      ],
      "aS": [
        96.4,
        95.6,
        94.5
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        3,
        9,
        4
      ],
      "disputes": [
        4,
        0,
        5
      ],
      "audit": {
        "total": 21,
        "trig": 7,
        "crit": 1,
        "mat": 6,
        "strong": 0,
        "ids": [
          "RBAC-03",
          "RBAC-05",
          "CONC-04",
          "UI-04",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-r2::profile_agy-hydrogen-xhigh-only_sdlc-balanced",
      "ctier": "L3",
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced #r2",
      "wv": "HvH r2 L3 (v1)",
      "h": "agy",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.3",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 88.9,
      "g": 86.8,
      "a": 89.7,
      "cons": 88.5,
      "sp": 2.9,
      "cO": 87.5,
      "cF": 91.1,
      "gO": 83.2,
      "gF": 92.3,
      "aO": 87.4,
      "aF": 93.2,
      "cS": [
        92.3,
        85.4,
        89.1
      ],
      "gS": [
        92.6,
        84.6,
        83.3
      ],
      "aS": [
        97.6,
        81.4,
        90.3
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        13,
        9
      ],
      "disputes": [
        2,
        1,
        2
      ],
      "audit": {
        "total": 21,
        "trig": 7,
        "crit": 0,
        "mat": 7,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-02",
          "CONC-04",
          "UI-04",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-r2::profile_agy-helium-xhigh-only_sdlc-free",
      "ctier": "L3",
      "l": "agy-helium-xhigh-only@sdlc-free #r2",
      "wv": "HvH r2 L3 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 91.1,
      "g": 92,
      "a": 91.4,
      "cons": 91.5,
      "sp": 0.9,
      "cO": 89.8,
      "cF": 93.1,
      "gO": 88.1,
      "gF": 97.9,
      "aO": 88,
      "aF": 96.5,
      "cS": [
        92.2,
        90.1,
        91
      ],
      "gS": [
        96.1,
        91.5,
        88.5
      ],
      "aS": [
        96.2,
        86.1,
        91.8
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        7,
        7
      ],
      "disputes": [
        3,
        1,
        1
      ],
      "audit": {
        "total": 21,
        "trig": 6,
        "crit": 0,
        "mat": 6,
        "strong": 0,
        "ids": [
          "CONC-04",
          "UI-04",
          "PLAN-01",
          "PLAN-03",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "hvh-l3-r2::profile_agy-hydrogen-xhigh-only_sdlc-free",
      "ctier": "L3",
      "l": "agy-hydrogen-xhigh-only@sdlc-free #r2",
      "wv": "HvH r2 L3 (v1)",
      "h": "agy",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 89,
      "g": 89.5,
      "a": 89.5,
      "cons": 89.3,
      "sp": 0.5,
      "cO": 87.7,
      "cF": 90.9,
      "gO": 85.6,
      "gF": 95.3,
      "aO": 86.3,
      "aF": 94.2,
      "cS": [
        92.2,
        86,
        88.7
      ],
      "gS": [
        94.2,
        87.1,
        87.2
      ],
      "aS": [
        95.1,
        85.3,
        88
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        2,
        11,
        8
      ],
      "disputes": [
        1,
        1,
        2
      ],
      "audit": {
        "total": 21,
        "trig": 7,
        "crit": 0,
        "mat": 7,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-04",
          "UI-03",
          "UI-04",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "ds-l3-v1::profile_opencode-deepseek-v41-flash-high_sdlc-free",
      "ctier": "L3",
      "l": "deepseek-v41-flash-high@sdlc-free",
      "wv": "OpenCode DeepSeek (1214, L3 v1)",
      "h": "opencode",
      "fl": "sdlc-free",
      "scheme": "risk-audit:v1",
      "flowVer": "1.0",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 84.6,
      "g": 80.2,
      "a": 76.1,
      "cons": 80.3,
      "sp": 8.5,
      "cO": 83.7,
      "cF": 86,
      "gO": 73.4,
      "gF": 90.5,
      "aO": 71.9,
      "aF": 82.4,
      "cS": [
        82.8,
        85.5,
        85.6
      ],
      "gS": [
        80.3,
        82.3,
        78.3
      ],
      "aS": [
        76.9,
        73.1,
        78.3
      ],
      "ess": [
        true,
        false,
        true
      ],
      "dc": [
        4,
        12,
        13
      ],
      "disputes": [
        2,
        2,
        1
      ],
      "audit": {
        "total": 21,
        "trig": 8,
        "crit": 1,
        "mat": 7,
        "strong": 0,
        "ids": [
          "RBAC-03",
          "RBAC-05",
          "CONC-02",
          "CONC-04",
          "UI-04",
          "PLAN-01",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    },
    {
      "k": "ds-l3-v1::profile_opencode-go-deepseek-v41-flash-high_sdlc-balanced",
      "ctier": "L3",
      "l": "deepseek-v41-flash-high@sdlc-balanced",
      "wv": "OpenCode Go DeepSeek (1214, L3 v1)",
      "h": "opencode",
      "fl": "sdlc-balanced",
      "scheme": "risk-audit:v1",
      "flowVer": "2.4",
      "canon": true,
      "pass": true,
      "chk": "8/8 PASS",
      "c": 87.1,
      "g": 87.2,
      "a": 86.9,
      "cons": 87.1,
      "sp": 0.3,
      "cO": 85.5,
      "cF": 89.5,
      "gO": 84,
      "gF": 92,
      "aO": 83.8,
      "aF": 91.6,
      "cS": [
        89.4,
        82.2,
        89.7
      ],
      "gS": [
        92.6,
        86.5,
        82.6
      ],
      "aS": [
        95.2,
        82,
        83.6
      ],
      "ess": [
        true,
        true,
        true
      ],
      "dc": [
        4,
        11,
        9
      ],
      "disputes": [
        3,
        2,
        0
      ],
      "audit": {
        "total": 21,
        "trig": 6,
        "crit": 0,
        "mat": 6,
        "strong": 0,
        "ids": [
          "RBAC-05",
          "CONC-04",
          "UI-03",
          "UI-04",
          "PLAN-04",
          "PLAN-05"
        ]
      }
    }
  ]
}
