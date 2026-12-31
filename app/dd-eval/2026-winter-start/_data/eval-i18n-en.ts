import type { EvalRunRow } from './eval-data'
import type { JudgeCaseStudy } from './judge-data'
import type { EvalLocale } from '../_lib/locale'

export const RUBRIC_LABELS_EN: Record<string, string> = {
  'specify:gaps': 'Gap Analysis',
  'specify:obligations': 'Acceptance Obligations (AC)',
  'specify:handoff': 'Handoff to Plan',
  'specify:grounding': 'Code Grounding',
  'specify:hitl': 'HITL Questions',
  'specify:stage-integrity': 'Stage Integrity',
  'specify:evidence': 'Specify Evidence',
  'plan:grounding': 'Plan Code Grounding',
  'plan:decision-quality': 'Technical Decisions',
  'plan:executable-work-graph': 'Executable DAG Graph',
  'plan:verification': 'Verification Plan',
  'plan:worker-context': 'Worker Context',
  'plan:routing': 'Routing',
  'plan:projection-integrity': 'Projection Integrity',
  'plan:evidence': 'Plan Evidence',
  'code:correctness': 'Code Correctness',
  'code:tests-and-checks': 'Tests & 8/8 Checks',
  'code:code-quality': 'Code Quality / YAGNI',
  'code:wave-execution': 'Wave Execution',
  'code:repair-discipline': 'Repair Discipline',
}

export const DOMAIN_LABELS_EN: Record<string, string> = {
  'locks-40p01': 'DB / 40P01 Locks',
  'security-next': 'Security / ?next=',
  'ui-390px': 'UI / SPA / 390px',
  'tests-timeouts': 'Tests & Timeouts',
  'mbb-yagni': 'MBB v3 / YAGNI',
}

export const WAVE_LABELS_EN: Record<string, string> = {
  'Balanced v1 (архив)': 'Balanced v1 (archive)',
  'L2 Перепрогон (чистый)': 'L2 Clean Rerun',
  'L3 Гибрид': 'L3 Hybrid',
  'Архив / перезапуск': 'Archive / Rerun',
}

export const RUN_NOTES_EN: Record<string, string> = {
  'wave4-astra::profile_codex-astra-xhigh_sdlc-free':
    'Clean solution: independently placed workspace-first locking against 40P01 and clock_timestamp() after lock acquisition. 0 findings from Agy.',
  'wave2-codex::profile_codex-sol-luna_sdlc-deep':
    '#1 on neutral Claude (92.5, 0 findings) with the tightest spread among leaders (Δ 2.7). Finished code stage in 16.3m thanks to a precise plan.',
  'wave6b-astra63-free::profile_codex-astra-63-high_sdlc-free':
    'Edged out 6.2 xhigh on Claude (89.8 vs 89.5), spent only 670k uncached tokens, and received 0 defects from Agy.',
  'wave5-rerun::profile_codex-astra-xhigh_sdlc-deep':
    'Clean code (0 defects from Agy); plan-review caught the opposing 40P01 lock order, though total runtime hit 87.2m.',
  'wave7b-codex-rerun::profile_codex-astra-63-high_sdlc-deep':
    'Wave 7b (with test hygiene): passed 8/8 with zero timeouts in 54.0m (43m faster than earlier attempt), scoring 97.8 from Agy with 0 code defects.',
  'wave8-sol-deep-rerun::profile_codex-sol-only_sdlc-deep':
    'Wave 8 (after timeout fixes, child-PID extensions, and task budgeting): clean 8/8 PASS in 71.4m with 0 repairs, 0 retries, and 0 critical/high bugs; minor medium notes on assertOnlyKeys and E2E fixture.',
  'wave3-senior::profile_agy-neon-only_sdlc-free':
    'Top consensus across all Agy runs (92.7): 0 repairs, adopted FOR NO KEY UPDATE, and handled ?next=/login -> / cleanly.',
  'wave3-senior::profile_agy-neon-only_sdlc-deep':
    'Fastest senior deep run (34.4m, 0 repairs, 1.23 min/work). Fixed ON CONFLICT and SQL now(), but kept FOR UPDATE on workspaces.',
  'wave1-agy::profile_agy-hydrogen-only_sdlc-free':
    'High neutral score among Agy sdlc-free runs (Claude 89.4): 0 repairs and just 13 works, though a 40P01 race remained between create and accept.',
  'wave7a-agy-rerun::profile_agy-neon-hydrogen_sdlc-free':
    'Wave 7a rerun without modifying sdlc-free passed 8/8 with 0 repairs and 1.50M uncached; the only drawback was keeping FOR UPDATE on workspaces.',
  'wave5-rerun::profile_codex-sol-only_sdlc-free':
    'Clean code (no 40P01 or UI bugs), but stretched to 109.9m because of a separate test-postgres wrapper.',
  'wave1-agy::profile_agy-neon-hydrogen_sdlc-deep':
    'Fast deep pairing (34.5m): caught and fixed the reinvite-vs-accept race in 1 reduce-fix round.',
  'wave2-codex::profile_codex-sol-luna_sdlc-free':
    'Near-identical judge agreement (Δ 1.2), though bloated with-test-db.ts (540 lines) and used pushState instead of replaceState.',
  'wave2-codex::profile_codex-luna-only_sdlc-free':
    'Fastest and cheapest Codex run (24.4m, 650k uncached, 97k output), but omitted negative API tests (401/404/expired) and committed output.json.',
  'wave7a-agy-rerun::profile_agy-hydrogen-only_sdlc-deep':
    'Wave 7a (dc8f84da): work graph shrank from 42 to 28 with 0 repairs and Claude rose to 87.5; only .memory-bank/index.md drifted out of sync.',
  'wave2-codex::profile_codex-luna-only_sdlc-deep':
    'Planning failure on the smaller model: bad zone partitioning broke ?workspaceId=, and parallel Memory Bank sync falsely claimed no E2E tests existed.',
  'balanced-codex::profile_codex-astra-63-high_sdlc-balanced':
    'Strong sdlc-balanced run: edged out sdlc-deep on neutral Claude (88.8 vs 88.3) while cutting works by 33% (20 vs 30) and Uncached In by 38% (887k vs 1.434M). 1 minor repair, 0 critical/high bugs.',
  'arch-l4::v1_balanced-codex::profile_codex-luna-only_sdlc-balanced':
    'Passed 8/8 checks with 85.9 Code Outcome from Claude at −40% Uncached In vs deep (923k vs 1.531M), but Flow dropped (79.4) after pickup_timeout on 4 reviewers (review-summary.json falsely approved) and 5 repairs.',
  'balanced-codex::profile_codex-sol-luna_sdlc-balanced':
    'Rerun with isolated codex-homes/<runId>: 5.9s median startup (no pickup_timeout, 3.5× faster). Bounded conflict resolver auto-merged both invitations.ts overlaps (wave_base 24.1s + stage_reduce 37.7s) -> 8/8 checks, 3 repairs (missed 2 advisories on expires_at and ON CONFLICT, stray output.json).',
  'balanced-agy::profile_agy-neon-only_sdlc-balanced':
    'Clean zero-repair run in just 12 works (−57% vs deep): beat sdlc-deep on Claude (89.5 vs 88.4) and saved 41.6% Uncached In (957k† vs 1.639M).',
  'balanced-agy::profile_agy-hydrogen-only_sdlc-balanced':
    'Highest Claude score across all Agy and junior runs (89.8): 0 repairs, 14 works (−50% vs deep), 8/8 checks, +2.3 pts on Claude vs sdlc-deep (87.5).',
  'arch-l4::v1_terra-l4::profile_codex-sol-terra_sdlc-balanced':
    '#2 on L4 by Claude (90.1) and #1 on sdlc-balanced (94.1 3J): 8/8 checks, 0 repairs, 0 defects from Claude & Agy, −64% Uncached In vs sol-luna@deep (790k vs 2.22M), .memory-bank share in rollout = 8.4% (18/215).',
  'terra-l4::profile_codex-terra-only_sdlc-free':
    'Clean 8/8 run with the lowest L4 spend (346.5k† uncached in, 97.6% cache hit, 9 works, 1 repair, .memory-bank = 6.3%), 1 successful transient_retry after 240s idle. 87.0 Claude / 90.2 3J.',
  'terra-l4::profile_codex-sol-terra_sdlc-free':
    '7/8 FAIL (test-web): WorkspaceApp.test.tsx:168 (one-time link and late response) exceeded the default 5000ms Vitest timeout (5426ms); code and E2E are sound (Claude 86.2 PASS, Codex 90.6 FAIL, Agy 90.5 FAIL).',
  'arch-l4::v1_terra-l4::profile_codex-terra-only_sdlc-balanced':
    '7/8 FAIL (test-browser): all 3 new invitations.spec.ts tests passed, but legacy core.spec.ts:86 timed out waiting for Active project (5s); plan omitted core.spec.ts from verify_cmd, missed direct-add vs accept race (fixed in reduce-fix), and left a stale blocker in roadmap.md.',
  'l2::profile_agy-hydrogen-only_sdlc-balanced':
    'L2 leader (task-priority-filter-v3): clean isolated rerun with --disable-slash-commands scored 90.9 Claude, 8/8 checks, 0 repairs, 0 hidden subagents.',
  'l2::profile_codex-luna-only_sdlc-balanced':
    'L2 baseline for the smaller Codex model: 86.5 Claude, 8/8 checks, 1 repair, 13 works, only 545k uncached input.',
  'l3::profile_agy-neon-hydrogen_sdlc-deep':
    'Former L3 leader (pre-Balanced v2): 89.0 Claude, 8/8 checks, 1 repair, 53 works (migration + RBAC + FOR UPDATE + multi-user E2E).',
  'l3::profile_codex-sol-luna_sdlc-deep':
    'L3 Codex hybrid (completed across 2 resumes; 49/51 turns in SQLite: 5.67M uncached, 47.58M cache read): 84.2 Claude, 8/8 checks, 57 works.',
  'l2::codex_gpt-6-1-terra_sdlc-free_58cb2e':
    'Early gpt-6.1-terra L2 baseline (task-priority-filter-v3, from benchmarks.jsonl; 20-criterion rubric was not archived).',
  'l2::codex_gpt-6-1-terra_sdlc-deep_58cb2e':
    'Early gpt-6.1-terra L2 baseline (task-priority-filter-v3, from benchmarks.jsonl; 20-criterion rubric was not archived).',
  'l3::codex_gpt-6-1-terra_sdlc-free_177b78':
    'Early gpt-6.1-terra L3 baseline (workspace-roles-and-members-v3, from benchmarks.jsonl; 20-criterion rubric was not archived).',
  'l3::codex_gpt-6-1-terra_sdlc-deep_177b78':
    'Early gpt-6.1-terra L3 baseline (workspace-roles-and-members-v3, from benchmarks.jsonl; 20-criterion rubric was not archived).',
  'arch-l4::23c768_profile_agy-neon-hydrogen_sdlc-free':
    'Archived Wave 1 Agy: 6/8 FAIL (test-api and test-web failed). Replaced by clean Wave 7a run (bf8eca).',
  'arch-l4::23c768_profile_agy-hydrogen-only_sdlc-deep':
    'Archived Wave 1 Agy: pre-fix sdlc-deep (42 works, 2 repairs, 86.9 Claude). Replaced by Wave 7a after graph compaction (dc8f84d).',
  'arch-l4::977189_profile_codex-sol-only_sdlc-deep':
    'Archived Wave 3: 0/0 FAIL (verify_cmd planner crash before checks). Replaced by Wave 8 (2c41d8).',
  'arch-l4::977189_profile_codex-sol-only_sdlc-free':
    'Archived Wave 3: 0/0 FAIL (crash before final checks). Replaced by clean Wave 5 rerun (971fa1).',
  'arch-l4::73325d_profile_codex-astra-xhigh_sdlc-deep':
    'Archived Wave 4: 0/0 FAIL due to verify_cmd bug / test timeout. Replaced by Wave 5 (971fa1).',
  'arch-l4::36b191_profile_codex-astra-63-high_sdlc-deep':
    'Archived Wave 6: pre-fix sdlc-deep (before test-strategy patch dc8f84d), 87.5 Claude. Replaced by Wave 7b (a8c0b9).',
  'arch-l4::36b191_profile_codex-astra-63-high_sdlc-free':
    'Archived Wave 6: 0/0 FAIL (infra crash at CPU load 121). Replaced by clean Wave 6b run (7b1537).',
  'arch-l4::971fa1_profile_codex-sol-only_sdlc-deep':
    'Archived Wave 5: 0/0 FAIL after verify_cmd timeouts (HEAD=baseCommit). Replaced by clean Wave 8 run (2c41d8).',
  'arch-l4::a8c0b9_profile_codex-sol-only_sdlc-deep':
    'Archived Wave 7b: 0/0 FAIL caused by spurious exit 124 idle timeouts. Replaced by Wave 8 (2c41d8).',
  'balanced-v2::profile_codex-terra-only_sdlc-balanced':
    'Balanced v2: 8/8 PASS, 0 repairs, 89.6 Claude / 94.3 Codex / 95.4 Agy (93.1 3J, +8.0 vs v1) in 1699s (2.4× faster). Plan review caught direct-add vs accept lock order and restored email NOT NULL; 0 code defects from Claude and Agy.',
  'balanced-v2::profile_codex-sol-terra_sdlc-balanced':
    'Balanced v2 (#1 in sdlc-balanced by Agy 96.8 and Claude 89.8 / 93.1 3J): work graph shrank from 19 to 14, 0 repairs, 1558.8s (2.4× faster than v1), −20% Uncached In (635k) and −34% Output (97.0k).',
  'balanced-v2::profile_codex-luna-only_sdlc-balanced':
    'Balanced v2: 8/8 PASS, repairs cut 5→1, 2.4× faster (2299s), scores up to 85.5 Claude (+2.2) / 86.9 Codex / 87.8 Agy (86.7 3J), but violated the non-goal 409 on POST /members (Codex ess=FAIL on plan) and scope rules during repair.',
  'l3::profile_codex-terra-only_sdlc-balanced_v2':
    'Holdout L3 on Balanced v2 (#1 on L3 by Claude 89.1, 92.8 Codex, 96.3 Agy, 92.7 3J): beat both sdlc-deep (86.9) and sdlc-free (84.4) in 18 works (2.2× fewer than deep), 0 repairs, 1513.9s, and −72% Uncached In vs deep (600k vs 2.15M).',
  'sota-v23::profile_sota-codex-agy-v1_sdlc-balanced':
    'risk-audit:v2 #1: 91.1 3J (88.8 / 92.4 / 92.2), 8/8 PASS, 0 repairs, 5/25 risks (0 crit, 0 CONC-*). NUL in email closed (only lone surrogates left in SEC-04). 17w, 1893.7s, 1.10M* unc.',
  'hvh-v2::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    'risk-audit:v2 (balanced@2.3): 87.9 3J (85.9 / 88.2 / 89.5), ess 3/3, 9/25 risks (0 crit). (Archived v2: superseded by risk-audit:v2.1 re-audit after SEC-02/SEC-07 split and PLAN-04 fix.)',
  'hvh-v2::profile_agy-helium-xhigh-only_sdlc-balanced':
    'risk-audit:v2 (balanced@2.3): 87.2 3J (87.0 / 86.0 / 88.5), ess 2/3, 8/25 risks (1 crit SEC-02: dot-segment reached pushState). (Archived v2: superseded by risk-audit:v2.1 re-audit after SEC-02/SEC-07 split and PLAN-04 fix.)',
  'hvh-v2::profile_agy-helium-xhigh-only_sdlc-free':
    'risk-audit:v2 (free@1.0): 86.9 3J (86.8 / 86.2 / 87.8), ess 2/3, SEC-02 only in spec/plan. (Archived v2: superseded by risk-audit:v2.1 re-audit after SEC-02/SEC-07 split and PLAN-04 fix.)',
  'hvh-v2::profile_agy-hydrogen-xhigh-only_sdlc-free':
    'risk-audit:v2 (free@1.0): 86.2 3J (86.3 / 84.8 / 87.6), ess 2/3, 10/25 risks. (Archived v2: superseded by risk-audit:v2.1 re-audit after SEC-02/SEC-07 split and PLAN-04 fix.)',
  'hvh-v2::profile_agy-neon-helium-xhigh_sdlc-balanced':
    'risk-audit:v2 (balanced@2.3): 84.9 3J (86.0 / 85.3 / 83.3; Claude rejudged after quota reset), ess 1/3, 8/8 PASS, 0 repairs, 10/25 risks. Lowest total tokens among risk-audit:v2 balanced: 8.79M* total (incl. reasoning, 938k* unc).',
  'neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_1':
    'L4 3+3 A1 (neon-high + helium-xhigh, v2.1): 87.9 3J (86.9/88.1/88.7), ess 3/3, 8/26 risks (0 crit). 1161.4s, 8.68M* total, 930k* unc, 235k* out, 133k reas.',
  'neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_2':
    'L4 3+3 A2 (neon-high + helium-xhigh, v2.1): 86.7 3J (86.6/86.1/87.5), ess 2/3 (Codex failed plan/code on CONC-02/CONC-03), 10/26 risks. 970.2s, 6.26M* total, 1042k* unc, 123k reas.',
  'neon3x3-v21::profile_agy-neon-helium-xhigh_sdlc-balanced_3':
    'L4 3+3 A3 (neon-high + helium-xhigh, v2.1): 87.1 3J (86.4/86.5/88.4), ess 2/3 (Codex failed plan on CONC-01), 11/26 risks. 1191.0s, 7.68M* total, 927k* unc, 139k reas.',
  'neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_1':
    'L4 3+3 B1 (neon-xhigh + helium-xhigh, v2.1): 87.2 3J (87.1/86.1/88.4), ess 2/3 (Codex code:ess=false), 9/26 risks. 1806.3s, 12.82M* total, 1249k* unc, 238k reas.',
  'neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_2':
    'L4 3+3 B2 (neon-xhigh + helium-xhigh, v2.1): 87.9 3J (87.8/87.0/89.0), ess 3/3, 9/26 risks. 1657.9s, 10.58M* total, 1173k* unc, 236k reas.',
  'neon3x3-v21::profile_agy-neon-xhigh-helium-xhigh_sdlc-balanced_3':
    'L4 3+3 B3 (neon-xhigh + helium-xhigh, v2.1, series best): 88.9 3J (88.6/88.4/89.8; Claude patched in), ess 3/3, 7/26 risks. 1791.8s, 13.10M* total, 1248k* unc, 242k reas.',
  'hvh-v21::profile_agy-helium-xhigh-only_sdlc-balanced':
    '3D matrix L4 v2.1 (balanced@2.3): 87.2 3J (87.0/87.4/87.3), ess 3/3, 8/26 risks (0 crit — SEC-02 reclassified as SEC-07). −35.4% total vs Hydrogen (12.99M* vs 20.11M*), 1637.2s, 20w, 1835k* unc (cache 85.1%).',
  'hvh-v21::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    '3D matrix L4 v2.1 (balanced@2.3): 86.4 3J (85.7/85.9/87.7), ess 3/3, 9/26 risks (0 crit). Fell behind Helium after v2.1 calibration (−0.80 3J). 1518.4s, 15w, 20.11M* total, 1517k* unc (cache 92.2%).',
  'hvh-v21::profile_agy-helium-xhigh-only_sdlc-free':
    '3D matrix L4 v2.1 (free@1.0, best of the 4 cells in 4e75d3): 88.5 3J (86.6/88.6/90.2), ess 3/3, 8/26 risks (0 crit). 1140.8s, 16w, 10.17M* total, 1322k* unc (cache 86.4%).',
  'hvh-v21::profile_agy-hydrogen-xhigh-only_sdlc-free':
    '3D matrix L4 v2.1 (free@1.0): 86.3 3J (85.5/85.5/87.8), ess 2/3 (Codex failed plan/code on CONC-02/CONC-03 and SEC-04), 8/26 risks (0 crit). 1395.5s, 12w, 14.52M* total, 1103k* unc (cache 92.1%).',
  'hvh-l2-v1::profile_agy-helium-xhigh-only_sdlc-balanced':
    '3D matrix L2 v1 (balanced@2.3): 92.2 3J (90.1/93.6/93.0), ess 3/3, 8/8 PASS, 2/14 risks [UI-02, UI-03]. Same work count as Hydrogen (10w): −19% uncached (750k*, cache 86.0%) and −57% total (5.63M*), 750.3s.',
  'hvh-l2-v1::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    '3D matrix L2 v1 (balanced@2.3, #1 on L2): 93.5 3J (90.8/94.5/95.2), ess 3/3, 8/8 PASS, 2/14 risks [UI-02, PLAN-04]. 1103.8s, 10w, 13.10M* total, 927k* unc (cache 92.7%).',
  'hvh-l2-v1::profile_agy-helium-xhigh-only_sdlc-free':
    '3D matrix L2 v1 (free@1.0): 92.3 3J (90.6/92.5/93.7; Claude patched in), ess 3/3, 8/8 PASS, 3/14 risks [UI-02, PLAN-01, PLAN-04]. 1032.1s, 14w, 9.48M* total, 1099k* unc (cache 87.9%).',
  'hvh-l2-v1::profile_agy-hydrogen-xhigh-only_sdlc-free':
    '3D matrix L2 v1 (free@1.0): 92.0 3J (91.0/92.0/93.1; Claude & Agy patched in), ess 3/3, 8/8 PASS, 5/14 risks [UI-02, UI-03, PLAN-01, PLAN-04, PLAN-05]. 1150.9s, 10w, 13.64M* total, 966k* unc (cache 92.7%).',
  'hvh-l3-v1::profile_agy-helium-xhigh-only_sdlc-balanced':
    '3D matrix L3 v1 (balanced@2.3): 90.8 3J (88.9/91.5/91.9), ess 3/3, 8/8 PASS, 5/21 risks [RBAC-05, CONC-04, UI-04, PLAN-04, PLAN-05] — identical set to free. 951.8s, 17w, 10.63M* total, 1491k* unc (cache 85.2%).',
  'hvh-l3-v1::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    '3D matrix L3 v1 (balanced@2.3, #1 on L3): 91.1 3J (88.8/91.1/93.5), ess 3/3, 8/8 PASS, 6/21 risks (+UI-03 over Helium set). 1251.1s, 15w, 18.25M* total, 1223k* unc (cache 93.1%).',
  'hvh-l3-v1::profile_agy-helium-xhigh-only_sdlc-free':
    '3D matrix L3 v1 (free@1.0): 89.0 3J (88.4/88.4/90.3), ess 3/3, 8/8 PASS, 5/21 risks (same 5 as balanced@2.3). 1020.0s, 16w, 9.90M* total, 1457k* unc (cache 84.6%).',
  'hvh-l3-v1::profile_agy-hydrogen-xhigh-only_sdlc-free':
    '3D matrix L3 v1 (free@1.0): 88.0 3J (89.2/86.4/88.4; Agy patched in), ess 2/3 (Codex code:ess=false on CONC-02/RBAC-04), 8/21 risks. 1075.3s, 10w, 13.62M* total, 849k* unc (cache 93.6%).',
  'hvh-l3-r2::profile_agy-helium-xhigh-only_sdlc-balanced':
    'Repeat r2 L3 v1 (balanced@2.3): 90.2 3J (88.8/86.4/95.5; Claude patched in), 7/21 risks. 979.9s, 16w, 9.26M* total, 1299k* unc (cache 85.2%), API ≈ $6.29.',
  'hvh-l3-r2::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    'Repeat r2 L3 v1 (balanced@2.3): 88.5 3J (88.9/86.8/89.7; Claude patched in), 7/21 risks. 1120.4s, 12w, 15.27M* total, 1190k* unc (cache 91.9%), API ≈ $7.40.',
  'hvh-l3-r2::profile_agy-helium-xhigh-only_sdlc-free':
    'Repeat r2 L3 v1 (free@1.0): 91.5 3J (91.1/92.0/91.4; Claude patched in), 6/21 risks. 857.9s, 11w, 7.90M* total, 934k* unc (cache 87.7%), API ≈ $4.26.',
  'hvh-l3-r2::profile_agy-hydrogen-xhigh-only_sdlc-free':
    'Repeat r2 L3 v1 (free@1.0): 89.3 3J (89.0/89.5/89.5; Claude patched in), 7/21 risks. 1256.8s, 12w, 17.06M* total, 1367k* unc (cache 91.7%), API ≈ $7.11.',
  'hvh-l4-r2::profile_agy-helium-xhigh-only_sdlc-balanced':
    'Repeat r2 L4 v2.1 (balanced@2.3): 87.9 3J (87.5/86.9/89.3; Claude patched in), ess 3/3, 8/26 risks (0 crit). 978.0s, 15w, 8.05M* total, 1120k* unc (cache 85.2%), API ≈ $5.81.',
  'hvh-l4-r2::profile_agy-hydrogen-xhigh-only_sdlc-balanced':
    'Repeat r2 L4 v2.1 (balanced@2.3): 85.8 3J (85.9/85.7/85.7; Claude patched in), ess 3/3, 9/26 risks (1 crit). 1965.5s, 18w, 18.22M* total, 1377k* unc (cache 92.1%), API ≈ $8.86.',
  'l5-pilot::profile_agy-helium-xhigh-only_sdlc-free':
    '#2 on L5 v2 (#1 on free@1.0): 84.4 3J (86.4/80.4/86.5), 8/8 PASS, 12/24 risks (3 crit). 2747.2s (45.8m), 28w, 32.73M* total, 2873k* unc (cache 90.9%), API ≈ $15.25.',
  'l5-pilot::profile_agy-helium-xhigh-only_sdlc-balanced':
    'L5 balanced@2.3 (Agy 3/3 patched in): 84.2 3J (86.4/79.1/87.1), 8/8 PASS, 12/24 risks (2 crit). 2.8–6.1× faster than DeepSeek/Hy4.1/Kimi (34.5m; only Muse Ember bal@2.4 29.0m is faster), 19w, 23.57M* total, 2471k* unc (cache 89.1%), API ≈ $12.21.',
  'l5-pilot::profile_codex-sol-terra_sdlc-balanced':
    'Archived L5 balanced@2.3 FAIL: 52.3 3J (51.6/53.1/52.1; Claude patched in), 0/3 Ess, 8/24 risks (2 crit — over-engineering / YAGNI). Superseded by sdlc-balanced@2.4 (81.5). 3718.8s, 23w, 37.69M* total, 1469k* unc (cache 96.1%), API ≈ $7.61.',
  'l5-v24::profile_codex-sol-terra_sdlc-balanced':
    'L5 balanced@2.4 (+29.2 pts over v2.3 FAIL): 81.5 3J (83.3/79.8/81.5), 8/8 PASS, 9/24 risks (2 crit). 4786.9s (79.8m), 34w, 43.54M* total, 2203k* unc (cache 94.9%), API ≈ $9.89 (sol $7.38 + terra $2.51).',
  'ds-l3-v1::profile_opencode-deepseek-v41-flash-high_sdlc-free':
    'DeepSeek v4.1 Flash rev 1214 (high, free@1.0): 80.3 3J (84.6/80.2/76.1), 8/8 PASS, 8/21 risks (1 crit). 2789.9s, 14w, 11.40M total, 1006k unc (cache 90.9%), API eq ≈ $0.37.',
  'ds-l3-v1::profile_opencode-go-deepseek-v41-flash-high_sdlc-balanced':
    'DeepSeek v4.1 Flash rev 1214 (high, balanced@2.4, +6.8 pts vs free): 87.1 3J (87.1/87.2/86.9), 8/8 PASS, 6/21 risks (0 crit). 2741.4s, 14w, 13.23M total, 694k unc (cache 94.6%), API eq ≈ $0.30.',
  'ds-l4-v21::profile_opencode-go-deepseek-v41-flash-high_sdlc-free':
    'DeepSeek v4.1 Flash rev 1214 (high, free@1.0): 84.5 3J (84.4/84.7/84.4), 8/8 PASS, 12/26 risks (0 crit). 1146.0s, 10w, 11.51M total, 459k unc (cache 95.9%), API eq ≈ $0.23.',
  'ds-l4-v21::profile_opencode-go-deepseek-v41-flash-high_sdlc-balanced':
    'DeepSeek v4.1 Flash rev 1214 (high, balanced@2.4): 84.2 3J (85.3/82.4/84.8), 8/8 PASS, 10/26 risks (0 crit). 1783.2s, 19w, 13.85M total, 838k unc (cache 93.8%), API eq ≈ $0.35.',
  'ds-l4-v21::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced':
    'L4 price/quality leader (max, balanced@2.4): 87.5 3J (87.2/88.0/87.4, Δ=0.8!), ess 3/3, 8/8 PASS, 8/26 risks (0 crit). Matches Helium r2 (87.9) at API eq ≈ $0.38 vs $5.81–$8.28 (~15–22×). 1055.2s, 17w, 16.37M total, 776k unc (cache 95.2%).',
  'ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-free':
    'DeepSeek max L5 (free@1.0): 75.2 3J (78.7/71.9/75.1), ess 0/3, 8/8 PASS, 14/24 risks (3 crit). Trailed balanced@2.4 by −6.4 pts. 4632.3s (77.2m), 15w, 66.35M total, 1556k unc (cache 97.6%), API eq ≈ $0.98.',
  'ds-l5-v2::profile_opencode-go-deepseek-v41-flash-max_sdlc-balanced':
    'L5 price/quality leader (max, balanced@2.4): 81.6 3J (82.9/80.3/81.5), ess 2/3, 8/8 PASS, 12/24 risks (2 crit). Parity with Codex sol-terra@v2.4 (81.5) at API eq ≈ $1.08 vs $9.89 (~9×) and −2.6 pts below Helium ($12.21, ~11×). 5693.4s (94.9m), 22w, 60.88M total, 1881k unc (cache 96.9%).',
  'hy41-l4-v21::profile_opencode-go-hy41-flash-high_sdlc-free':
    'Hy4.1 Flash (high, free@1.0): 76.8 3J (80.8/74.6/75.1), ess 1/3 (Claude PASS, Codex/Agy FAIL), 8/8 PASS, 15/26 risks (1 crit). 2260.9s, 16w, 24.56M total, 1078k unc (cache 95.6%), API eq ≈ $0.20.',
  'hy41-l4-v21::profile_opencode-go-hy41-flash-high_sdlc-balanced':
    'Hy4.1 Flash (high, balanced@2.4): 77.8 3J (82.6/77.0/73.8, Δ=8.8), ess 1/3, 8/8 PASS, 16/26 risks (2 crit). Ultra-low L4 price (≈ $0.14, slightly above Muse Ember bal $0.11), but −9.7 pts below DeepSeek max. 1706.2s, 14w, 14.88M total, 818k unc (cache 94.5%).',
  'hy41-l5-v2::profile_opencode-go-hy41-flash-high_sdlc-balanced':
    'Hy4.1 Flash L5 (high, balanced@2.4): 78.8 3J (83.2/76.4/76.7, Δ=6.8), ess 1/3, 8/8 PASS, 17/24 risks (5 crit: CRYPTO-01/02, SSRF-02, CONC-03, PLAN-01). API eq ≈ $0.35, 6247.0s (104.1m), 20w, 49.60M total, 1657k unc (cache 96.6%). Note: paired L5 free failed at 127.0m (0/8 checks, $0.48) on a 300s conflict-resolver timeout in events.ts — fixed in dd-flow-cli.',
  'kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-free':
    'Kimi K3.2 Flash (max, free@1.0): 86.8 3J (87.3/85.6/87.5), ess 2/3, 8/8 PASS, 8/26 risks (0 crit). 4345.9s (72.4m), 17w, 54.45M total, 1904k unc (cache 96.5%), API eq ≈ $1.59.',
  'kimi-l4-v21::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced':
    'Kimi K3.2 Flash (max, balanced@2.4): 85.3 3J (86.2/83.5/86.1), ess 2/3, 8/8 PASS, 10/26 risks (0 crit). balanced cut total tokens by 52% and duration by 34% vs free. 2853.4s (47.6m), 13w, 26.13M total, 1056k unc (cache 95.9%), API eq ≈ $0.94.',
  'kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-balanced':
    '#4 on L5 v2 (#3 among balanced / #2 among bal@2.4; max, balanced@2.4): 82.3 3J (86.1/80.5/80.4), ess 1/3 (split on CONC-03), 8/8 PASS, 0 repairs, 9/24 risks (1 crit: CONC-03 — tied with SubQ Savant 1.5 for fewest crit). Heavy footprint: 12572.8s (209.5m), 23w, 161.60M total, 5873k unc (cache 96.3%), API eq ≈ $5.45. vs L5 free: +1.6 pts, −3 risks (crit 3 → 1).',
  'kimi-l5-v2::profile_opencode-go-kimi-k32-flash-max_sdlc-free':
    'Kimi K3.2 Flash L5 (max, free@1.0): 80.7 3J (85.6/77.4/79.0), ess 1/3, 8/8 PASS, 0 repairs, 12/24 risks (3 crit: CRYPTO-02, SSRF-02, CONC-03). Faster and cheaper than balanced (9383.7s / 156.4m, 33w, 115.58M* total, 5797k* unc, cache 94.9%, API eq ≈ $4.41 over 42/46 turns; 4 null turns were instant Weekly-quota rejections), but −1.6 pts and +2 crit vs balanced@2.4.',
  'muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-free':
    'Muse Ember 1.1 (max, free@1.0): 85.9 3J (84.7/86.2/86.8), ess 2/3 (YNY), 8/8 PASS, 8/26 risks (0 crit). Fastest and cheapest L4 run (907.4s / 15.1m, 15w, 12.95M total, 719k unc, cache 94.4%, API eq ≈ $0.15).',
  'muse-l4-v21::profile_opencode-go-muse-ember-11-max_sdlc-balanced':
    'Muse Ember 1.1 (max, balanced@2.4): 80.6 3J (84.9/78.8/78.2), ess 1/3 (YNN), 8/8 PASS, 16/26 risks (2 crit: CONC-01, PLAN-02; reasoning dropped to 61k vs 106k in free). 946.2s (15.8m), 18w, 11.08M total, 619k unc (cache 94.3%), API eq ≈ $0.11.',
  'muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-balanced':
    'Muse Ember 1.1 L5 (max, balanced@2.4): 77.3 3J (81.2/74.7/76.0), ess 1/3 (YNN), 8/8 PASS, 13/24 risks (2 crit: CRYPTO-02, CONC-03). New L5 speed and price record (1738.0s / 29.0m — faster than Helium 34.5m, API eq ≈ $0.26, 21w, 29.93M total, 1135k unc, cache 96.2%). vs L5 free: +4.0 pts, crit 4 → 2.',
  'muse-l5-v2::profile_opencode-go-muse-ember-11-max_sdlc-free':
    'Muse Ember 1.1 L5 (max, free@1.0): 73.3 3J (78.8/70.0/71.2), ess 0/3 (NNN), 8/8 PASS, 0 HITL, 0 repairs, 15/24 risks (4 crit: CRYPTO-02, SSRF-03, CONC-03, PLAN-01). 2216.7s (36.9m), 25w, 49.18M total, 1587k unc (cache 96.7%), API eq ≈ $0.38.',
  'terra-l4-v21::profile_codex-terra-only_sdlc-balanced':
    'Codex Terra 6.1 (xhigh, balanced@2.4): 88.0 3J (86.8/88.1/89.2), ess 3/3 (YYY), 8/8 PASS, 0 repairs, 10/26 risks (0 crit) — #1 single-model balanced on L4 v2.1. 1595.2s (26.6m), 18w, 6.72M total, 508k unc (cache 92.3%), API eq ≈ $1.19.',
  'terra-l4-v21::profile_codex-terra-only_sdlc-free':
    'Codex Terra 6.1 (xhigh, free@1.0): 82.7 3J (82.7/85.1/80.3), ess 3/3 (YYY), 8/8 PASS, 1 repair, 11/26 risks (1 crit: PLAN-02 — API test worker edited route outside scope). 1349.3s (22.5m), 11w, 6.59M total, 369k unc (cache 94.3%), API eq ≈ $1.04.',
  'terra-l5-v2::profile_codex-terra-only_sdlc-free':
    'Codex Terra 6.1 L5 (xhigh, free@1.0): 78.1 3J (76.9/79.8/77.7), ess 2/3 (YNY), 8/8 PASS, 2 repairs, 12/24 risks (2 crit: CONC-03, PLAN-01). Lowest total tokens on L5 (12.36M, 586k unc, cache 95.2%, 2819.9s / 47.0m, 13w, API eq ≈ $1.78). Paired L5 balanced@2.4 (r2 after dd-eval HITL defaults fix) passed 8/8 with 80.5 3J (YNY, 55.0m, $3.07; r1 2ec5f8 hit an HITL loop at 0015-plan).',
  'terra-l5-v2::profile_codex-terra-only_sdlc-balanced':
    'Codex Terra 6.1 L5 (xhigh, balanced@2.4, r2 rerun after dd-eval HITL defaults fix): 80.5 3J (81.2/81.0/79.3), ess 2/3 (YNY), 8/8 PASS, 1 repair, 0 unplanned HITL, 11/24 risks (2 crit: CONC-03, PLAN-01). 3300.2s (55.0m), 30w, 20.82M total, 1169k unc (cache 94.3%), API eq ≈ $3.07. First attempt (2ec5f8) hit an 8-round HITL loop at 0015-plan ($4.05).',
  'luna-l4-v21::profile_codex-luna-only-max_sdlc-balanced':
    'Codex Luna 6 (max, balanced@2.4, after removing max→xhigh clamp in dd-harness): 84.1 3J (83.3/84.4/84.5), ess 3/3 (YYY), 8/8 PASS, 0 repairs, 9/26 risks (0 crit). 3299.0s (55.0m), 22w, 16.42M total, 1042k unc (cache 93.5%), API eq ≈ $0.43.',
  'luna-l4-v21::profile_codex-luna-only-max_sdlc-free':
    'Codex Luna 6 (max, free@1.0): 80.0 3J (82.1/80.4/77.5), ess 2/3 (YNY), 8/8 PASS, 0 repairs, 13/26 risks (1 crit: PLAN-02 — stray root status file). 2728.9s (45.5m), 14w, 12.18M total, 671k unc (cache 94.4%), API eq ≈ $0.28.',
  'luna-l5-v2::profile_codex-luna-only-max_sdlc-free':
    'Codex Luna 6 L5 (max, free@1.0): 79.8 3J (82.0/78.4/79.0), ess 1/3 (YNN), 8/8 PASS, 1 repair, 16/24 risks (2 crit: CONC-03, PLAN-01). Beat Terra free (78.1), Hy4.1 (78.8), and Muse Ember (77.3/73.3) on 3J, though slow: 8350.9s (139.2m), 24w, 34.42M* total / 1609k* unc (cache 95.2%, 23/25 SQLite turns; 2 exit-124 idle retries without usage), API eq ≈ $0.77*.',
  'luna-l5-v2::profile_codex-luna-only-max_sdlc-balanced':
    'Codex Luna 6 L5 (max, balanced@2.4): 79.2 3J (81.1/79.3/77.3), ess 1/3 (YNN), 8/8 PASS, 1 repair, 14/24 risks (4 crit: CRYPTO-01, CRYPTO-02, CONC-03, PLAN-01). 8385.7s (139.8m), 23w, 32.77M* total / 1470k* unc (cache 95.4%, 22/23 SQLite turns; 1 exit-124 idle retry without usage), API eq ≈ $0.76*.',
  'subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-balanced':
    'SubQ Savant 1.5 (max, balanced@2.4): 86.5 3J (82.2/87.7/89.6), ess 3/3 (YYY), 8/8 PASS, 1 repair, 10/26 risks (0 crit). 3524.8s (58.7m), 18w, 28.60M total, 1641k unc (cache 94.2%), API eq ≈ $0.69 ($6.43 total for 4/4 at OpenCode Go $0.10/$0.01/$0.50).',
  'subq-l4-v21::profile_opencode-go-subq-savant-15-max_sdlc-free':
    'SubQ Savant 1.5 (max, free@1.0): 84.9 3J (81.2/85.6/87.8), ess 2/3 (YNY), 8/8 PASS, 0 repairs, 8/26 risks (0 crit — zero criticals even on sdlc-free). 3696.5s (61.6m), 9w, 29.03M total, 1003k unc (cache 96.5%), API eq ≈ $0.56.',
  'subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-balanced':
    'SubQ Savant 1.5 L5 (max, balanced@2.4): 85.1 3J (82.6/83.3/89.5), ess 2/3 (YNY), 8/8 PASS, 1 repair, 8/24 risks (1 crit: SSRF-02 only; CRYPTO-02, CONC-03, and PLAN-01 downgraded to mat) — #1 on L5 v2 (ahead of Helium free 84.4 / bal 84.2 and Kimi max 82.3). Heavy footprint: 12285.5s (204.8m), 32w, 140.02M total, 4745k unc (cache 96.6%), API eq ≈ $2.71.',
  'subq-l5-v2::profile_opencode-go-subq-savant-15-max_sdlc-free':
    'SubQ Savant 1.5 L5 (max, free@1.0): 80.0 3J (82.0/78.1/80.0), ess 1/3 (YNN), 8/8 PASS, 0 repairs, 10/24 risks (2 crit: CONC-03, PLAN-01). 11129.7s (185.5m), 19w, 143.43M total, 4157k unc (cache 97.1%), API eq ≈ $2.47. vs L5 balanced@2.4: +5.1 pts, crit 2 → 1.',
}

export const JUDGE_CASE_STUDIES_EN: Record<
  string,
  {
    title: string
    badge?: string
    summary: string
    claudeNote: string
    codexNote: string
    agyNote: string
    verdictWho: string
  }
> = {
  'wave5-sol-deep': {
    title: '1. Largest spread Δ 16.1 — codex-sol-only@sdlc-deep (hist. Wave 5)',
    verdictWho: 'Claude & Agy were more accurate',
    summary:
      'reduce hit max_repairs=3 (5000ms timeouts, core.spec.ts:86, and exit 124), leaving candidate HEAD at an empty diff from baseCommit even though working code lived in draft bundles.',
    claudeNote: 'Code = 22.5 (ess=false): fairly zeroed delivery because no code reached HEAD.',
    codexNote: 'Code = 54.5 (ess=false): doubled the code score by reading working code inside the unmerged reduce bundle.',
    agyNote: 'Code = 26.3 (ess=false): inspected the bundles thoroughly while keeping the strict penalty for empty HEAD.',
  },
  'wave1-nh-free': {
    title: '2. Early Essential split — agy-neon-hydrogen@sdlc-free (hist. 6/8)',
    verdictWho: 'Claude & Agy on gate; Codex on bugs',
    summary:
      'One of the rare cases (alongside sol-terra@free 7/8 and luna-only@balanced v2) where judges split on the essential gate. test-api and test-web failed (6/8 checks).',
    claudeNote: 'Code 68.0, essential=false — correctly failed the mandatory tests-and-checks criterion.',
    codexNote: 'Code 75.1, essential=TRUE (gave 6.5/10 to failing tests-and-checks!), yet was the ONLY judge to catch the accept-then-create race and stale row in WorkspaceApp.',
    agyNote: 'Code 77.3, essential=false (5.5/10) — accurately flagged the 181-line AC-6 with 4 scrypt registrations.',
  },
  'wave7b-vs-wave8-sol-deep': {
    title: '3. Before & after timeout fix — codex-sol-only@sdlc-deep (Wave 7b FAIL Δ 10.7 → Wave 8 PASS Δ 7.6)',
    verdictWho: 'All 3 confirmed the fix; Codex dug deepest (7 vs 2 & 1)',
    summary:
      'In Wave 7b the run hit the 1200s wall-clock cap on a heavy task (~9.8KB) with Δ 10.7 spread. After dd-flow-cli@4354fe07 and dd-memorybank@fce7b14c fixes in Wave 8, it passed 8/8 with zero repairs and zero critical/high bugs.',
    claudeNote: '88.8 (2 medium): precisely caught the api-routes verify_cmd mismatch (password-validation instead of app-wiring) and single-workspace E2E fixture.',
    codexNote: '93.6 (7 medium): dug deepest, finding assertOnlyKeys echoing unknown keys in 400 and briefing/structured scope drift in web-owner.',
    agyNote: '96.4 (1 medium): rewarded clean 8/8 checks, flagging only the api-routes verify_cmd.',
  },
  'wave7b-astra63-deep': {
    title: '4. Biggest dispute among clean 8/8 runs (Δ 9.5) — codex-astra-63-high@sdlc-deep (Wave 7b)',
    verdictWho: '88.3–93.9 is closer to reality',
    summary:
      'Solved 40P01 via FOR KEY SHARE + FOR UPDATE and wrote 201 API + 87 Web + 5 E2E tests. Agy scored near ceiling (97.8, 0 defects), while Claude and Codex each kept one caveat.',
    claudeNote: '88.3: deducted points because lock ordering only emerged after plan-review (FIND-001) and for a wave-1 SCN-002 regression.',
    codexNote: '93.9: 1 high against initial specify, but 94.8 on code (noted accept skipped token length re-check and UI refresh dropped history on error).',
    agyNote: '97.8 (0 defects): scored final HEAD 10/10 for correctness and tests.',
  },
  'wave3-neon-free': {
    title: '5. Pro-Gemini Self-Bias (Δ 8.0) — agy-neon-only@sdlc-free',
    verdictWho: 'Codex & Claude were more accurate',
    summary:
      'Solid run with FOR NO KEY UPDATE and zero repairs where the 8.0-point gap came from Agy inflating its own model family (+8.0 vs Claude).',
    claudeNote: '88.7: deducted for early-stage gaps (FOR UPDATE and ?next=/login) closed during review.',
    codexNote: '92.8: beyond clean code, caught a local UI bug when auto-revoking an expired invite.',
    agyNote: '96.7 (94.9/99.3): near-ceiling marks across all three stages (typical +6.68 pro-Gemini trend).',
  },
  'wave2-sol-luna-deep': {
    title: '6. Agreement at the top (Δ 2.7) — codex-sol-luna@sdlc-deep',
    verdictWho: 'Classic example of 3-judge value',
    summary:
      'Top run on neutral Claude (0 findings) and tightest spread among leaders. Clearly shows each judge catching a distinct class of edge cases.',
    claudeNote: '92.5, 0 defects: confirmed architectural cleanliness.',
    codexNote: '95.2, 3 edge defects: caught an A→B→A token-switch race and missing CONFLICT assertion in the race test.',
    agyNote: '94.6, 3 edge defects: flagged the silent fallback of truncated /invite/bad to "/" and empty state rendered next to an alert.',
  },
  'balanced-sol-luna': {
    title: '7. Consensus after bounded conflict resolver (Δ 2.5) — codex-sol-luna@sdlc-balanced',
    verdictWho: 'All 3 gave PASS 8/8 within 2.5 pts',
    summary:
      'After isolating codex-homes and fixing bounded conflict resolver, both invitations.ts overlaps (wave_base 24.1s and stage_reduce 37.7s) auto-merged; 3 repair rounds and 2 skipped plan-review advisories pulled Flow down.',
    claudeNote: '86.5 (code=84.3): noted 8/8 checks, penalized stray output.json at root and 2 skipped advisories.',
    codexNote: '88.1 (code=82.5): praised spec and plan (+1.6 overall vs Claude: 88.1 vs 86.5, despite 82.5 vs 84.3 on code).',
    agyNote: '89.0 (code=82.3): awarded 89.0 for clean 8/8 checks and automatic conflict merging.',
  },
  'terra-sol-free-ess-split': {
    title: '8. Essential-gate split on a 7/8 flake (Δ 4.4) — codex-sol-terra@sdlc-free',
    verdictWho: 'Codex & Agy: FAIL | Claude: PASS with penalty',
    summary:
      'Only failure across 8 checks: one new unit test (WorkspaceApp.test.tsx:168) exceeded the 5000ms limit (5426ms); code and E2E are clean.',
    claudeNote: '86.2 (code=78.8): cut tests-and-checks and repair-discipline to 6.5/7.0 while keeping essential=PASS.',
    codexNote: '90.6 (code=76.5): set essential=FAIL on code (76.5/87.5) due to the failing test-web check.',
    agyNote: '90.5 (code=78.5): also set essential=FAIL (code=78.5) and flagged tests placed outside describe.',
  },
  'sota-v23-risk-audit-v2': {
    title: '9. SOTA v2.3 under risk-audit:v2: 0 critical & 0 CONC-* (Δ = 3.6)',
    verdictWho: 'Unanimous (ess 3/3)',
    summary:
      'Under strict v2 domain auditing (25 checks across 4 domains), composite profile sota-codex-agy-v1@sdlc-balanced scored 91.1 3J with 5/25 triggered risks (0 critical, 0 CONC-*). Spread tightened to 3.6 pts; the only disputes touched borderline SEC-04 (lone surrogates) and stale PLAN-04.',
    claudeNote: '88.8 (Out 88.1 / Flow 89.8, ess PASS). Disputed plan:SEC-04 and code:SEC-04 as minor hardening: NUL returns 400 and lone UTF-16 surrogates do not break the contract.',
    codexNote: '92.4 (Out 89.5 / Flow 96.7, ess PASS). Disputed plan:PLAN-04: parallel docs still converged with final tests and passed mb-lint.',
    agyNote: '92.2 (Out 89.3 / Flow 96.5, ess PASS). No disputes; confirmed CONC-* and critical risks were fully closed.',
  },
  'helium-vs-hydrogen-sec02-ess-split': {
    title: '10. Helium vs Hydrogen: why SEC-02 and PLAN-04 sparked disputes',
    badge: 'Calibration v2 → v2.1',
    verdictWho: 'Risk split needed',
    summary:
      'Audit v2 flagged SEC-02 (critical) on 4 of 5 agy cells, but review revealed two distinct classes: in free@1.0 the gap existed only in spec/plan (HEAD enforced it), while in balanced@2.3 (helium and neon-helium) dot-segments reached history.pushState. On PLAN-04, the auditor penalized a stale line from base commit a6b543d0.',
    claudeNote: 'Scored 87.0 (ess PASS) and disputed specify:SEC-02 / code:SEC-02 as over-graded critical: pushState stays same-origin. That drove the SEC-02 / SEC-07 split in v2.1.',
    codexNote: 'Scored 86.0 (ess FAIL) without disputing audit v2; recorded the real dot-segment normalization defect in HEAD on balanced@2.3.',
    agyNote: 'Scored 88.5 (ess PASS), disputed specify:SEC-02 (canonical <human_answer> preserved), and surfaced the baseline PLAN-04 typo from commit a6b543d0 on sibling cells.',
  },
  'l4-v2-to-v21-calibration-flip': {
    title: '11. Calibration v2 → v2.1 on 4e75d3: critical 3 → 0, disputes 16 → 8',
    verdictWho: 'L4 leader flipped',
    summary:
      'After splitting SEC-02 (open-redirect) from SEC-07 (same-origin dot-segment in pushState) and excluding the baseline PLAN-04 typo (commit a6b543d0), all 4 cells of 4e75d3 were rejudged under risk-audit:v2.1. Triggered criticals dropped to zero (3 → 0), auditor disputes halved (16 → 8), and L4 leadership flipped cleanly to Helium: 87.23 vs 86.43 on balanced and 88.47 vs 86.27 on free.',
    claudeNote: 'Scored helium@free 86.6 (ess PASS, 0 disputes vs 2 in v2) and hydrogen@balanced 85.7 (3 disputes).',
    codexNote: 'Cleared ess FAIL (caused by inflated SEC-02) from helium@balanced (87.4, ess PASS) and helium@free (88.6, ess PASS). Kept the sole ess FAIL on hydrogen@free (85.5) for genuine CONC-02/CONC-03 and SEC-04.',
    agyNote: 'Raised helium@free to 90.2 (ess PASS, 2 disputes vs 3 in v2) and confirmed 0 critical across all 4 cells.',
  },
  'l4-3x3-neon-codex-essential-gate': {
    title: '12. 3+3 Experiment (0c7200): Codex strictness on Essential (3/6 vs 6/6)',
    verdictWho: 'Codex stricter on races',
    summary:
      'Across 6 repeated L4 runs (neon-high A1–A3 vs neon-xhigh B1–B3 + helium-xhigh), Claude and Agy gave Essential PASS to 6/6 cells while Codex failed Essential on 3 of 6 (A2, A3, B1) for reissue/accept deadlock risk (CONC-02), expiry check before lock (CONC-03), and incomplete double-accept spec requirements (CONC-01). On A2 the score spread was just Δ = 1.4 yet PASS/FAIL diverged.',
    claudeNote: 'A2: 86.6 (ess PASS, 1 dispute). Gave 6/6 Essential PASS overall and reacted most strongly to neon-xhigh (+3.10 on Plan).',
    codexNote: 'A2: 86.1 (ess FAIL on plan & code, 0 disputes): strictly treats CONC-02/CONC-03 as blocking contract gaps even with 8/8 green checks.',
    agyNote: 'A2: 87.5 (ess PASS, 0 disputes), maintaining the softest band across all 6/6 runs (87.5–89.8).',
  },
  'l3-v1-hydrogen-free-conc02-split': {
    title: '13. L3 v1 hydrogen@free: sole ess FAIL (8/21 risks)',
    verdictWho: 'Codex (caught CONC-02)',
    summary:
      'On L3 (21 risks), hydrogen@free was the only Essential failure in the L3 branch (2/3): member PATCH/DELETE checked owner rights before sql.begin without re-checking under lock (CONC-02), and uppercase UUIDs in :userId returned 404 (RBAC-04). balanced@2.3 avoided both.',
    claudeNote: '89.2 (Out 88 / Flow 90.9, ess PASS, 3 def., 5 disputes): logged CONC-02 as medium and disputed auditor flags on placeholder captions and viewer 403-before-409.',
    codexNote: '86.4 (Out 81 / Flow 94.4, ess FAIL on code, 12 def., 2 disputes): rightly elevated CONC-02 to high and added RBAC-04/UI-04 — sole judge failing Essential.',
    agyNote: '88.4 (Out 85.1 / Flow 93.3, ess PASS, 9 def., 3 disputes): rated risks medium and disputed part of the migration 0002→0003 auditor flags.',
  },
  'l5-codex-v23-to-v24-yagni-fix': {
    title: '14. L5 Codex sol-terra: jump v2.3 → v2.4 (52.3 → 81.5) after YAGNI fix',
    verdictWho: '3/3 judge agreement',
    summary:
      'On L5 (workspace-webhooks-outbox-v3, 24 risks), Codex sol-terra over-engineered under sdlc-balanced@2.3 and failed (52.3 3J, 0/3 Ess). After planning fixes in sdlc-balanced@2.4, the same profile reached 8/8 PASS and 81.5 3J (+29.2 pts, 9/24 risks, 2 crit: CRYPTO-01 & PLAN-01) at API eq ≈ $9.89.',
    claudeNote: 'Raised score from 51.6 (v2.3, ess FAIL) to 83.3 (v2.4, Out 83.0 / Flow 83.8, ess PASS, 6 def.).',
    codexNote: 'Raised score from 53.1 (v2.3, ess FAIL) to 79.8 (v2.4, Out 75.8 / Flow 85.7, ess FAIL on CRYPTO-01/PLAN-01, 12 def.).',
    agyNote: 'Raised score from 52.1 (v2.3, ess FAIL) to 81.5 (v2.4, Out 77.8 / Flow 87.1, ess FAIL on plan / PASS on code, 11 def.).',
  },
  'l4-deepseek-max-neutral-judge-consensus': {
    title: '15. Neutral DeepSeek max on L4: Δ = 0.8 across all 3 judges',
    verdictWho: 'Zero Self-Bias',
    summary:
      'DeepSeek v4.1 Flash (rev 1214, max) belongs to none of the OpenAI, Google, or Anthropic families. On L4 balanced@2.4 all three judges converged within 0.8 pts (87.2 / 88.0 / 87.4, 3/3 Ess PASS, 8/26 risks, 0 crit) — clean evidence of tight judge agreement without family bias.',
    claudeNote: '87.2 (Out 85.6 / Flow 89.5, ess PASS, 5 def., 1 dispute) — nearly identical to Agy.',
    codexNote: '88.0 (Out 82.7 / Flow 95.9, ess PASS, 12 def., 0 disputes) — highest Flow in the trio.',
    agyNote: '87.4 (Out 84.1 / Flow 92.4, ess PASS, 12 def., 0 disputes) — squarely between Claude and Codex.',
  },
  'l4-l5-hy41-judge-split-risk-severity': {
    title: '16. Hy4.1 Flash (L4/L5): Claude vs Codex/Agy split (Δ = 6.2–8.8) on crit risks',
    verdictWho: 'Codex & Agy stricter',
    summary:
      'Across all three completed Hy4.1 Flash runs (L4 free, L4 balanced@2.4, L5 balanced@2.4), Claude passed Essential (80.8–83.2) while Codex and Agy both failed Essential (73.8–77.0, Δ = 6.2–8.8 pts), penalizing critical risks far more sharply (L5: 5 crit — CRYPTO-01/02, SSRF-02, CONC-03, PLAN-01).',
    claudeNote: 'L5 bal@2.4: 83.2 (Out 79.8 / Flow 88.4, ess PASS, 9 def., 3 disputes). L4: 80.8 (free) and 82.6 (bal).',
    codexNote: 'L5 bal@2.4: 76.4 (Out 68.4 / Flow 88.3, ess FAIL, 23 def.). L4: 74.6 (free) and 77.0 (bal).',
    agyNote: 'L5 bal@2.4: 76.7 (Out 71.7 / Flow 84.1, ess FAIL, 22 def.). L4: 75.1 (free) and 73.8 (bal).',
  },
  'l5-kimi-max-conc03-deadlock-split': {
    title: '17. Kimi K3.2 max L5: prior lowest risk count (9/24, before SubQ 8/24), yet YNN on CONC-03',
    verdictWho: 'Claude PASS vs Codex/Agy FAIL',
    summary:
      'On L5 (balanced@2.4), Kimi K3.2 Flash max closed every SSRF risk plus CRYPTO-01/03 (9/24 risks, 1 crit, 0 repairs, 8/8 PASS). Yet all three judges spotted one systemic CONC-03 defect (AB-BA 40P01 deadlock on workspace_members and a 1ms lease margin above the 5s HTTP timeout): Claude rated it medium while Codex and Agy rated it critical (Δ = 5.7 pts).',
    claudeNote: '86.1 (Out 85.9 / Flow 86.5, ess PASS, 6 def., 0 disputes): logged CONC-03 as medium and praised the cohesive 4-wave build.',
    codexNote: '80.5 (Out 74.6 / Flow 89.4, ess FAIL, 21 def., 0 disputes): elevated CONC-03 to critical (lease overlap during send + AB-BA deadlock on mutual assignments).',
    agyNote: '80.4 (Out 78 / Flow 83.9, ess FAIL on plan / PASS on code, 18 def., 0 disputes): penalized the same AB-BA lock cycle in plan and missing lease buffer.',
  },
  'l4-l5-muse-ember-11-speed-vs-depth-split': {
    title: '18. Muse Ember 1.1 max (L4/L5): speed record (15–37m, $0.90 for 4/4) & Δ = 6.5–8.8 split on crit risks',
    verdictWho: 'Agreement at 0 crit vs split at 2–4 crit',
    summary:
      'Neutral Muse Ember 1.1 max passed all 4/4 cells (8/8 PASS) at minimal cost (≈$0.90 total, 15.1–36.9m). On L4 free (0 crit, 8/26) judges agreed closely (Δ = 2.1, YNY). Once 2–4 critical risks appeared (L4 bal: 2 crit, Δ = 6.7; L5 bal: 2 crit, Δ = 6.5; L5 free: 4 crit, Δ = 8.8), Claude stayed lenient while Codex and Agy cut sharply.',
    claudeNote: 'L4 free: 84.7 (ess PASS) · L4 bal: 84.9 (ess PASS) · L5 bal: 81.2 (Out 80.6 / Flow 82.1, ess PASS, 7 def., 3 disputes) · L5 free: 78.8 (ess FAIL).',
    codexNote: 'L4 free: 86.2 (ess FAIL) · L4 bal: 78.8 (ess FAIL) · L5 bal: 74.7 (Out 69.4 / Flow 82.7, ess FAIL, 24 def., 3 disputes) · L5 free: 70.0 (ess FAIL).',
    agyNote: 'L4 free: 86.8 (ess PASS) · L4 bal: 78.2 (ess FAIL) · L5 bal: 76.0 (Out 72.8 / Flow 80.7, ess FAIL, 21 def., 1 dispute) · L5 free: 71.2 (ess FAIL).',
  },
  'l4-l5-codex-terra-xhigh-luna-max-split': {
    title: '19. Codex Terra 6.1 xhigh vs Luna 6 max (L4/L5): both 4/4 PASS — Terra L4 88.0 YYY & L5 bal r2 80.5 YNY ($3.07) vs Luna 4/4 for ≈$2.24',
    badge: 'risk-audit:v2 / v2.1 · Codex',
    verdictWho: 'Δ = 1.2–2.4 on L4 bal & Terra L5 bal r2 (all 1.2–4.8)',
    summary:
      'On L4 v2.1, Terra 6.1 xhigh balanced@2.4 hit 88.0 3J (YYY, 10/26, 0 crit, $1.19 — #1 single-model balanced). First L5 balanced@2.4 attempt (2ec5f8) hit an 8-round HITL loop over AC-5 ($4.05), while r2 rerun after the dd-eval HITL defaults fix passed cleanly: 80.5 3J (YNY, Δ=1.9, 11/24, 2 crit, 55.0m, $3.07 — 1.0 pt behind sol-terra at $9.89). Luna 6 max (without max→xhigh clamp) also passed 4/4 (≈$2.24 total; L5 79.8/79.2 YNN at ~139m).',
    claudeNote: 'Terra L4 bal: 86.8 (YYY), L4 free: 82.7 (YYY), L5 bal r2: 81.2 (ess PASS), L5 free: 76.9 (ess PASS). Luna L4 bal: 83.3 (YYY), L4 free: 82.1 (ess PASS), L5 free: 82.0 (ess PASS), L5 bal: 81.1 (ess PASS).',
    codexNote: 'Terra L4 bal: 88.1 (YYY), L4 free: 85.1 (YYY), L5 bal r2: 81.0 (ess FAIL), L5 free: 79.8 (ess FAIL). Luna L4 bal: 84.4 (YYY, Δ=1.2), L4 free: 80.4 (ess FAIL), L5 free: 78.4 (ess FAIL), L5 bal: 79.3 (ess FAIL).',
    agyNote: 'Terra L4 bal: 89.2 (YYY), L4 free: 80.3 (YYY), L5 bal r2: 79.3 (ess PASS), L5 free: 77.7 (ess PASS). Luna L4 bal: 84.5 (YYY), L4 free: 77.5 (ess PASS), L5 free: 79.0 (ess FAIL), L5 bal: 77.3 (ess FAIL).',
  },
  'l4-l5-subq-savant-15-max-l5-leader-split': {
    title: '20. SubQ Savant 1.5 max (L4/L5): #1 on L5 v2 (85.1 3J, 1 crit) & judge spread Δ = 6.6–7.4',
    badge: 'risk-audit:v2 / v2.1 · OpenCode',
    verdictWho: 'Agy 87.8–89.6 vs Claude 81.2–82.6',
    summary:
      'Neutral OpenCode Go model SubQ Savant 1.5 max (4M context, $0.10/$0.01/$0.50) closed 4/4 (8/8 PASS, 0 failures or retries, ≈$6.43 total). On L5 balanced@2.4 it took #1 on L5 v2 (85.1 3J, 8/24 risks, 1 crit: SSRF-02; free → bal +5.1 pts), and on L4 it cleared even sdlc-free with 0 critical risks (8/26). Agy scored it noticeably higher than Claude (Δ = 6.6–7.4 on L4 and 6.9 on L5 bal), while Codex confirmed the L5 bal jump (83.3 vs 78.1 on free). L5 footprint is heavy: 185.5–204.8m and 140–143M tokens.',
    claudeNote: 'L4 free: 81.2 (ess PASS, 8 def.) · L4 bal: 82.2 (ess PASS, 11 def.) · L5 free: 82.0 (ess PASS, 8 def.) · L5 bal: 82.6 (Out 81.1 / Flow 84.8, ess PASS, 12 def., 2 disputes) — strict, steady 81.2–82.6 band.',
    codexNote: 'L4 free: 85.6 (ess FAIL, 14 def.) · L4 bal: 87.7 (ess PASS, 16 def.) · L5 free: 78.1 (ess FAIL, 21 def.) · L5 bal: 83.3 (Out 78.1 / Flow 91.0, ess FAIL, 12 def., 2 disputes) — confirmed the L5 free → bal jump (+5.2 pts).',
    agyNote: 'L4 free: 87.8 (ess PASS, 13 def.) · L4 bal: 89.6 (ess PASS, 13 def.) · L5 free: 80.0 (ess FAIL, 19 def.) · L5 bal: 89.5 (Out 86.8 / Flow 93.5, ess PASS, 7 def., 4 disputes) — even without Agy, Claude+Codex average 83.0 on L5 bal.',
  },
}

export function getRunNote(r: EvalRunRow, locale: EvalLocale): string {
  if (locale === 'en') {
    return RUN_NOTES_EN[r.k] ?? r.note
  }
  return r.note
}

export function getWaveLabel(wv: string, locale: EvalLocale): string {
  if (locale === 'en') {
    return WAVE_LABELS_EN[wv] ?? wv
  }
  return wv
}

export function getRubricLabel(id: string, fallbackRu: string, locale: EvalLocale): string {
  if (locale === 'en') {
    return RUBRIC_LABELS_EN[id] ?? fallbackRu
  }
  return fallbackRu
}

export function getDomainLabel(id: string, fallbackRu: string, locale: EvalLocale): string {
  if (locale === 'en') {
    return DOMAIN_LABELS_EN[id] ?? fallbackRu
  }
  return fallbackRu
}

export function getJudgeCountLabel(j: string, locale: EvalLocale): string {
  if (locale === 'en') {
    return j.replace('всего', 'total')
  }
  return j
}

export function getCaseStudyLocalized(cs: JudgeCaseStudy, locale: EvalLocale): JudgeCaseStudy {
  if (locale !== 'en') return cs
  const tr = JUDGE_CASE_STUDIES_EN[cs.id]
  if (!tr) return cs
  return {
    ...cs,
    title: tr.title,
    badge: tr.badge ?? cs.badge,
    summary: tr.summary,
    claudeNote: tr.claudeNote,
    codexNote: tr.codexNote,
    agyNote: tr.agyNote,
    verdictWho: tr.verdictWho,
  }
}
