import { GLOSSARY, type GlossaryEntry } from './glossary'
import type { EvalLocale } from './locale'

export const GLOSSARY_EN: Record<string, GlossaryEntry> = {
  'dd-eval': {
    id: 'dd-eval',
    term: 'dd-eval',
    short: 'Benchmark runner for agentic pipelines',
    definition:
      'Executes L1–L5 tasks inside isolated git worktrees with PostgreSQL, runs 8 automated checks, and passes code diffs and stage logs to LLM judges.',
  },
  'dd-flow': {
    id: 'dd-flow',
    term: 'dd-flow',
    short: 'Wave orchestrator (DAG + Work Pool)',
    definition:
      'Stage engine running specify → plan → plan-review → code → reduce. Dispatches tasks to parallel workers and merges branches automatically.',
  },
  'dd-tasks': {
    id: 'dd-tasks',
    term: 'dd-tasks',
    short: 'Full-stack benchmark repository',
    definition:
      'A monorepo built on Fastify, Drizzle, PostgreSQL, React, Vitest, and Playwright where every model starts from the exact same base commit.',
  },
  l2: {
    id: 'l2',
    term: 'L2 (task-priority-filter-v3)',
    short: 'Task 2/5: UI + API + E2E with no migrations',
    definition:
      'Add task priority filtering and SQL sorting across the backend API, React UI, browser E2E tests, and Memory Bank v3.',
  },
  l3: {
    id: 'l3',
    term: 'L3 (workspace-roles-and-members-v3)',
    short: 'Task 3/5: DB migration + RBAC + row locks',
    definition:
      'Add a viewer role, member management, and last-owner protection under concurrent requests via a PostgreSQL migration and FOR UPDATE locking.',
  },
  l4: {
    id: 'l4',
    term: 'L4 (workspace-invitations-v3)',
    short: 'Task 4/5: tokens, 40P01 races & SPA security',
    definition:
      'Workspace invitations using one-time SHA-256 tokens with TTL, revocation, strict 401/404/403/409 ordering, 40P01 deadlock safety, ?next= open-redirect defense, and 390px E2E tests.',
  },
  l5: {
    id: 'l5',
    term: 'L5 (workspace-webhooks-outbox-v3)',
    short: 'Task 5/5: transactional outbox, HMAC & SSRF',
    definition:
      'Webhook subscriptions with a transactional outbox, HMAC signing, retries/dead-letter handling, SSRF blocking (DNS rebinding, private IPv4/IPv6 ranges), delivery races, and 24 risks in risk-audit:v2.',
  },
  'sdlc-deep': {
    id: 'sdlc-deep',
    term: 'sdlc-deep',
    short: 'Strict 9-aspect SDLC flow',
    definition:
      'v3 flow where 9 specialist reviewers audit the plan (DB, security, 390px UI, tests, YAGNI, etc.) and implementation splits into fine-grained waves.',
  },
  'sdlc-free': {
    id: 'sdlc-free',
    term: 'sdlc-free',
    short: 'Compact unconstrained SDLC flow',
    definition:
      'Streamlined flow where the planner chooses the work count itself (typically 9–18) and runs a single combined plan review instead of 9 specialist reviewers.',
  },
  'sdlc-balanced': {
    id: 'sdlc-balanced',
    term: 'sdlc-balanced',
    short: 'Balanced SDLC flow (vNext)',
    definition:
      'Rework of sdlc-deep: aspect-review criteria are passed via context packs while work count drops 25–57%, curbing uncached token overhead.',
  },
  judge: {
    id: 'judge',
    term: 'Judge (LLM Judge)',
    short: 'External auditor of code and stage logs',
    definition:
      'Reads the git diff, 8 check results, and logs from every stage (specify, plan, code) after a run completes, scoring 20 rubric criteria.',
  },
  consensus: {
    id: 'consensus',
    term: 'Consensus (3J / 1J)',
    short: 'Average of three judges (Claude, Codex, Agy)',
    definition:
      'On L4, L5, L3 (Balanced v2), and the entire risk-audit line (v1, v2, v2.1), every run is scored by three distinct model families (Claude, Codex gpt-6.2-sol, Agy gemini-4-neon); consensus is their mean. Early direct L2/L3 runs used a single neutral Claude judge.',
  },
  outcome: {
    id: 'outcome',
    term: 'Outcome Score (60%)',
    short: 'Score for final code and tests',
    definition:
      '60% of the Combined score: contract correctness, test coverage, regressions, security issues, and repository cleanliness in HEAD.',
  },
  'flow-score': {
    id: 'flow-score',
    term: 'Flow Score (40%)',
    short: 'Score for planning and wave execution',
    definition:
      '40% of the Combined score: specify/plan quality, worker context precision, wave discipline, and repair count.',
  },
  combined: {
    id: 'combined',
    term: 'Combined Score',
    short: 'Overall score (0.6×Outcome + 0.4×Flow)',
    definition:
      'Total run score on a 0–100 scale: 60% weighted on final code/tests and 40% on stage execution quality.',
  },
  'essential-gate': {
    id: 'essential-gate',
    term: 'Essential Gate',
    short: 'Mandatory requirements cutoff (PASS/FAIL)',
    definition:
      'Hard gate on core requirements (working code, all 8 checks, primary contracts). Failing any essential criterion triggers FAIL regardless of average score.',
  },
  'uncached-input': {
    id: 'uncached-input',
    term: 'Uncached Input',
    short: 'Input tokens excluding prompt cache hits',
    definition:
      'Freshly read prompt tokens: for Codex (and newer Agy risk-audit:v1/v2/v2.1 runs where inputTokens includes cache), computed as inputTokens − cacheReadTokens. Earlier direct Agy runs already reported inputTokens without cache.',
  },
  'cache-hit': {
    id: 'cache-hit',
    term: 'Cache Hit %',
    short: 'Share of input served from prompt cache',
    definition:
      'Percentage of prompt tokens served from prefix cache (cacheRead / (uncached + cacheRead)). Long waves hit 91–97%, sharply reducing cost.',
  },
  works: {
    id: 'works',
    term: 'Works (DAG tasks)',
    short: 'Number of worker executions in the DAG',
    definition:
      'Total tasks dispatched by dd-flow across all stages (specify, plan, review, code, reduce, and repair). Reflects plan granularity.',
  },
  repairs: {
    id: 'repairs',
    term: 'Repairs (fix rounds)',
    short: 'Unplanned fix passes after reviews or checks',
    definition:
      'How many times code had to be fixed after failing test/lint/typecheck, a merge conflict, or a reviewer finding.',
  },
  hitl: {
    id: 'hitl',
    term: 'HITL (Human-in-the-Loop)',
    short: 'Spec clarification questions during specify',
    definition:
      'Pause before planning: the model asks questions about ambiguous spec points, answered in benchmarks by the case auto-resolver.',
  },
  'shared-fork': {
    id: 'shared-fork',
    term: 'shared-fork',
    short: 'Codex session forking for cache reuse',
    definition:
      'After warming up shared context, Codex workers fork from one base session, keeping cache hit rates at 92–97%.',
  },
  'per-work-reuse': {
    id: 'per-work-reuse',
    term: 'per-work-reuse',
    short: 'Role-scoped session reuse for Agy',
    definition:
      'In Agy (Gemini), workers are isolated by task type and reuse sessions within a wave without pulling unrelated context.',
  },
  'mbb-v3': {
    id: 'mbb-v3',
    term: 'MBB v3 (.memory-bank)',
    short: 'Repository knowledge base',
    definition:
      'The .memory-bank/ folder (architecture, roadmap, acceptance scenarios, API contracts). mb-lint validates it as one of the 8 mandatory checks.',
  },
  yagni: {
    id: 'yagni',
    term: 'YAGNI / Scope Discipline',
    short: 'Nothing extra beyond the task scope',
    definition:
      'Patch cleanliness check: no stray artifacts like output.json at repo root, no unrelated edits, and no bloated boilerplate.',
  },
  '40p01': {
    id: '40p01',
    term: 'Deadlock 40P01',
    short: 'PostgreSQL row-lock deadlock',
    definition:
      'Classic L4 trap: if one request locks workspace → invitation while another locks invitation → workspace, Postgres aborts one transaction under concurrency with 40P01.',
  },
  'for-update': {
    id: 'for-update',
    term: 'SELECT ... FOR UPDATE',
    short: 'Row-level transaction lock',
    definition:
      'SQL lock that serializes concurrent attempts to accept or revoke the same token (Promise.all race tests in L4).',
  },
  spearman: {
    id: 'spearman',
    term: 'Spearman ρ',
    short: 'Rank correlation between judges',
    definition:
      'Coefficient from −1 to +1 measuring how closely two judges order runs. In the direct baseline (33 PASS+FAIL runs), ρ sits at 0.80–0.87 (0.84–0.92 across all 97 triples).',
  },
  kendall: {
    id: 'kendall',
    term: 'Kendall τ',
    short: 'Pairwise rank agreement',
    definition:
      'Share of model pairs ordered identically by two judges, robust against outliers.',
  },
  mad: {
    id: 'mad',
    term: 'MAD (Mean |Δ|)',
    short: 'Mean absolute score gap between two judges',
    definition:
      'Average |Score1 − Score2| in points, showing how far apart two judges land on a typical run.',
  },
  'self-bias': {
    id: 'self-bias',
    term: 'Self-Bias (family shift)',
    short: 'Extra points awarded to own model family',
    definition:
      'Difference between (Judge − Claude) on own-family runs vs other-family runs. In direct (33 L4 runs), Agy (Gemini) adds +2.15..+2.17 pts and Codex adds +1.88..+3.22 pts.',
  },
  'discrimination-gap': {
    id: 'discrimination-gap',
    term: 'Discrimination Gap (PASS − FAIL)',
    short: 'Separation between passing and failing runs',
    definition:
      'Mean score difference between PASS and FAIL runs. In direct (24 PASS vs 9 FAIL), the gap is 16.8 for Claude and 17.3 for Agy vs 11.1 for Codex.',
  },
  pareto: {
    id: 'pareto',
    term: 'Pareto Frontier',
    short: 'Quality (Y) vs Cost/Time (X) chart',
    definition:
      'Highlights the top-left winners: highest score for the lowest time, tokens, or work count.',
  },
  whisker: {
    id: 'whisker',
    term: 'Min–Max Whisker',
    short: 'Three-judge score spread per run',
    definition:
      'Segment spanning the minimum to maximum judge score for a run; the diamond marks the mean (consensus).',
  },
  codex: {
    id: 'codex',
    term: 'Codex (OpenAI CLI)',
    short: 'OpenAI harness for GPT-6 / Astra / Sol / Terra / Luna',
    definition:
      'OpenAI CLI supporting shared-fork and reasoning efforts (low/high/xhigh/max). Keeps cache hit around ~94% with compact output.',
  },
  agy: {
    id: 'agy',
    term: 'Agy (Antigravity CLI)',
    short: 'Google harness for Gemini 4 (Neon / Hydrogen / Helium)',
    definition:
      'Google Antigravity CLI environment. Almost never triggers repair rounds (usually 0) and completes waves faster than the average Codex L4 run.',
  },
  opencode: {
    id: 'opencode',
    term: 'OpenCode (OpenCode Go)',
    short: 'CLI harness with Go plan for DeepSeek, Kimi, SubQ Savant, Muse Ember & Hy4.1',
    definition:
      'Multi-provider CLI tracking exact model revisions (e.g. rev 1214) and complete token usage (completeness: complete). Neutral model family relative to Claude/Codex/Agy judges.',
  },
  'deepseek-v41-flash': {
    id: 'deepseek-v41-flash',
    term: 'DeepSeek v4.1 Flash (rev 1214)',
    short: 'Price/quality leader on L3–L5 in OpenCode Go',
    definition:
      'Model opencode-go/deepseek-v4.1-flash (revision 1214, high and max efforts). API rates: $0.15 in / $0.003 cache / $0.60 out per 1M. L4 balanced@2.4 max scored 87.5 3J (3/3 Ess, 0 crit, ~$0.38); L5 balanced@2.4 hit 81.6 3J (~$1.08, matching Codex sol-terra at ~$9.89).',
  },
  'hy41-flash': {
    id: 'hy41-flash',
    term: 'Hy4.1 Flash (high)',
    short: 'Ultra-low-cost model in OpenCode Go ($0.07/$0.281)',
    definition:
      'Model opencode-go/hy4-flash at $0.07 in / $0.003 cache / $0.281 out per 1M. Very cheap ($0.14–$0.35, though slightly pricier than Muse Ember 1.1 $0.11–$0.38 on the same cells) with a weak risk profile (L4: 76.8–77.8, L5 balanced: 78.8 with 5 critical, 1/3 Ess).',
  },
  'kimi-k32-flash': {
    id: 'kimi-k32-flash',
    term: 'Kimi K3.2 Flash (max)',
    short: 'Heavy reasoning model in OpenCode Go ($0.30/$1.20)',
    definition:
      'Model opencode-go/kimi-k3.2-flash (max effort) at $0.30 in / $0.006 cache / $1.20 out per 1M. Passed 4/4 (8/8 PASS): L5 balanced@2.4 ranked #4 (#3 among balanced / #2 among bal@2.4, 82.3 3J, 9/24, 1 crit CONC-03, 0 repairs, 161.6M tok, 209.5m, ≈$5.45); L5 free@1.0 scored 80.7 3J (12/24, 3 crit, 115.6M* tok, 156.4m, ≈$4.41*).',
  },
  'subq-savant-15': {
    id: 'subq-savant-15',
    term: 'SubQ Savant 1.5 (max)',
    short: 'L5 v2 leader (85.1 3J, 1 crit) in OpenCode Go (4M context, $0.10/$0.50)',
    definition:
      'Model opencode-go/subq-savant-1.5 (low/high/max efforts, 4M context, $0.10 in / $0.01 cache / $0.50 out per 1M; half on OpenRouter). Passed 4/4 (8/8 PASS, 0 failures or retries, ≈$6.43 total): L5 balanced@2.4 ranked #1 on L5 v2 (85.1 3J, YNY, 8/24, 1 crit SSRF-02, 204.8m, 140.02M tok, $2.71), L5 free@1.0 — 80.0 3J (10/24, 2 crit, 185.5m, 143.43M tok, $2.47), L4 balanced@2.4 — 86.5 3J (YYY, 10/26, 0 crit, 58.7m, $0.69), L4 free@1.0 — 84.9 3J (YNY, 8/26, 0 crit even on free, 61.6m, $0.56).',
  },
  'muse-ember-11': {
    id: 'muse-ember-11',
    term: 'Muse Ember 1.1 (max)',
    short: 'Fastest & cheapest model in OpenCode Go ($0.07/$0.35)',
    definition:
      'Model opencode-go/muse-ember-1.1 (max effort) at $0.07 in / $0.002 cache / $0.35 out per 1M. Passed 4/4 (8/8 PASS) in 15.1–36.9m for ≈$0.90 total API eq: L4 free 85.9 3J (8/26, 0 crit, 15.1m, ≈$0.15), L4 balanced@2.4 80.6 3J (16/26, 2 crit, 15.8m, ≈$0.11), L5 balanced@2.4 77.3 3J (13/24, 2 crit, 29.0m, ≈$0.26 — L5 speed/cost record), L5 free@1.0 73.3 3J (15/24, 4 crit, 36.9m, ≈$0.38).',
  },
  helium: {
    id: 'helium',
    term: 'Gemini 4 Helium',
    short: 'Efficient counterpart to Gemini 4 Hydrogen in Agy',
    definition:
      'Model gemini-helium-xhigh (no -4- in ID): across the full 3D matrix L2/L3/L4 (12 cells, 36 verdicts) it beat Hydrogen XHigh by +0.44 3J and +1.23 Outcome (18/18 vs 16/18 Essential, −18.4% risks), using 36.9% fewer total tokens (9.80M vs 15.54M), with +20.8% uncached (1.33M vs 1.10M) due to a larger work graph (15.5 vs 12.0) and 85–88% vs 92–94% cache hit.',
  },
  'neon-xhigh': {
    id: 'neon-xhigh',
    term: 'Gemini 4 Neon XHigh',
    short: 'Upgraded planner in the 3+3 series',
    definition:
      'Uses gemini-4-neon-xhigh for specify/plan above a Helium XHigh worker. In the controlled 3+3 L4 series it gained +0.78 3J (+1.53 on Plan, +3.10 from Claude) and 8/9 vs 7/9 Essential, at +58.2% duration, +61.3% total tokens, and +81.0% reasoning.',
  },
  'risk-catalog': {
    id: 'risk-catalog',
    term: 'Risk Catalog (Memory Bank)',
    short: 'Structured domain risk catalog',
    definition:
      'Case risk database in Memory Bank format (index.md + domain files): L2 v1 has 14 risks (3 domains), L3 v1 has 21 risks (4 domains), L4 v2.1 has 26 risks (4 domains), and L5 v2 has 24 risks (6 domains). Audited prior to judging.',
  },
  'risk-audit': {
    id: 'risk-audit',
    term: 'Domain Risk Audit (v1 / v2 / v2.1)',
    short: 'Independent domain risk audit before judging',
    definition:
      'Pre-judge audit pass (codex:gpt-6.2-sol@high) over the risk catalog: L2 v1 (14 risks), L3 v1 (21 risks), L4 v2 (25 risks), calibrated L4 v2.1 (26 risks), and L5 v2 (24 risks across crypto/SSRF/concurrency/domain/ops/plan).',
  },
  'judging-scheme': {
    id: 'judging-scheme',
    term: 'Judging Scheme (direct / v1 / v2 / v2.1)',
    short: 'Evaluation rubric lineage in benchmarks.jsonl',
    definition:
      'direct is classic rubric judging without a risk audit. risk-audit:v2 (25 L4 / 24 L5 risks), risk-audit:v2.1 (calibrated 26 L4 risks), and risk-audit:v1 (14 L2 / 21 L3 risks) layer domain audits beneath judges and are tracked separately.',
  },
  head: {
    id: 'head',
    term: 'Repository HEAD',
    short: 'Final candidate git commit',
    definition:
      'If reduce fails to merge branches within its retry limit (as in historical Wave 5 FAIL), HEAD stays at baseCommit even when working code exists in draft bundles.',
  },
  'gpt-61-terra': {
    id: 'gpt-61-terra',
    term: 'GPT-6.1 Terra (xhigh)',
    short: 'Mid-tier Codex workhorse ($1/$0.05/$5)',
    definition:
      'Model gpt-6.1-terra in Codex ($1.00 in / $0.05 cache / $5.00 out per 1M). Closed 4/4 PASS: L4 bal@2.4 — 88.0 3J (YYY, 10/26, 0 crit, $1.19 — #1 single-model balanced on L4 v2.1), L4 free — 82.7 (YYY, $1.04), L5 bal@2.4 r2 — 80.5 (YNY, 11/24, 2 crit, 55.0m, 20.82M tok, $3.07; after HITL defaults fix, r1 looped on 0015-plan), L5 free — 78.1 (YNY, 47.0m, 12.36M tok — lowest L5 volume, $1.78).',
  },
  'gpt-6-luna': {
    id: 'gpt-6-luna',
    term: 'GPT-6 Luna (max)',
    short: 'Ultra-budget Codex model ($0.10/$0.01/$0.50)',
    definition:
      'Model gpt-6-luna in Codex with true max effort ($0.10 in / $0.01 cache / $0.50 out per 1M, after removing the max→xhigh clamp in dd-harness). Closed 4/4 (8/8 PASS, ≈$2.24 total): L4 84.1 bal (YYY, $0.43) / 80.0 free ($0.28), L5 79.8 free ($0.77*) / 79.2 bal ($0.76*) at ~139m per L5 run.',
  },
}

export function getGlossaryEntry(id: string, locale: EvalLocale): GlossaryEntry | undefined {
  if (locale === 'en') {
    return GLOSSARY_EN[id] ?? GLOSSARY[id]
  }
  return GLOSSARY[id]
}
