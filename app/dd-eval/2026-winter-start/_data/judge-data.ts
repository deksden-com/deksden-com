// Auto-generated from verified dd-eval 3-way judge datasets (33 direct + 6 risk-audit:v2 = 39 L4 runs, 117 verdicts)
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
  l: string
  wv: string
  h: "codex" | "agy" | string
  fl: string
  scheme: "direct" | "risk-audit:v2"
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
  defBreakdown: {
    canonical16: DefectBreakdownRow[]
    withHistoricalFails: DefectBreakdownRow[]
    riskAuditV2: DefectBreakdownRow[]
    all39: DefectBreakdownRow[]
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
      "scheme": "direct"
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
        "j": "Claude (32 всего)",
        "crit": 0,
        "high": 0,
        "med": 32,
        "attr": "Planner 20 · Worker 10 · None 2"
      },
      {
        "j": "Codex (76 всего)",
        "crit": 6,
        "high": 5,
        "med": 65,
        "attr": "Planner 44 · Worker 25 · None 7"
      },
      {
        "j": "Agy (67 всего)",
        "crit": 5,
        "high": 15,
        "med": 47,
        "attr": "Planner 47 · Worker 20 · None 0"
      }
    ],
    "all39": [
      {
        "j": "Claude (130 всего)",
        "crit": 0,
        "high": 14,
        "med": 116,
        "attr": "Planner 85 · Worker 37 · None 8"
      },
      {
        "j": "Codex (271 всего)",
        "crit": 8,
        "high": 29,
        "med": 234,
        "attr": "Planner 158 · Worker 99 · None 14"
      },
      {
        "j": "Agy (148 всего)",
        "crit": 18,
        "high": 27,
        "med": 103,
        "attr": "Planner 94 · Worker 54 · None 0"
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
    }
  ],
  "riskAuditV2": [
    {
      "k": "sota-v23::profile_sota-codex-agy-v1_sdlc-balanced",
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
      "l": "agy-hydrogen-xhigh-only@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3)",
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
      "l": "agy-helium-xhigh-only@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3)",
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
      "l": "agy-helium-xhigh-only@sdlc-free",
      "wv": "Helium vs Hydrogen (free@1.0)",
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
      "l": "agy-hydrogen-xhigh-only@sdlc-free",
      "wv": "Helium vs Hydrogen (free@1.0)",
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
      "l": "agy-neon-helium-xhigh@sdlc-balanced",
      "wv": "Helium vs Hydrogen (balanced@2.3)",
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
    }
  ]
}
