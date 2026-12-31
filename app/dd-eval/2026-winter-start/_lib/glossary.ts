export interface GlossaryEntry {
  id: string
  term: string
  short: string
  definition: string
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  'dd-eval': {
    id: 'dd-eval',
    term: 'dd-eval',
    short: 'Бенчмарк-раннер для агентных пайплайнов',
    definition:
      'Скрипт, который прогоняет задачи L1–L5 в отдельных git worktree с PostgreSQL, запускает 8 проверок и отдаёт код с логами судьям.',
  },
  'dd-flow': {
    id: 'dd-flow',
    term: 'dd-flow',
    short: 'Оркестратор волн (DAG + Work Pool)',
    definition:
      'Движок стадий specify → plan → plan-review → code → reduce. Раздаёт работы параллельным воркерам и сам сливает ветки.',
  },
  'dd-tasks': {
    id: 'dd-tasks',
    term: 'dd-tasks',
    short: 'Тестовый full-stack репозиторий',
    definition:
      'Учебный monorepo-проект на Fastify, Drizzle, PostgreSQL, React, Vitest и Playwright, где все модели стартуют с одного коммита.',
  },
  l2: {
    id: 'l2',
    term: 'L2 (task-priority-filter-v3)',
    short: 'Задача 2/5: UI + API + E2E без миграций',
    definition:
      'Добавить фильтр и SQL-сортировку по приоритету задач в backend API, React UI, браузерных E2E-тестах и Memory Bank v3.',
  },
  l3: {
    id: 'l3',
    term: 'L3 (workspace-roles-and-members-v3)',
    short: 'Задача 3/5: миграция БД + RBAC + блокировки',
    definition:
      'Добавить роль viewer, управление участниками и защиту последнего owner в гонке запросов через миграцию PostgreSQL и FOR UPDATE.',
  },
  l4: {
    id: 'l4',
    term: 'L4 (workspace-invitations-v3)',
    short: 'Сложная задача 4/5: токены, гонки 40P01 и защита SPA',
    definition:
      'Приглашения в воркспейс на одноразовых SHA-256 токенах с TTL, отзывом, строгим порядком 401/404/403/409, защитой от 40P01 и ?next= open-redirect и E2E на 390px.',
  },
  l5: {
    id: 'l5',
    term: 'L5 (workspace-webhooks-outbox-v3)',
    short: 'Максимальная задача 5/5: transactional outbox, HMAC и SSRF',
    definition:
      'Подписки на вебхуки с transactional outbox, HMAC-подписями, ретраями/dead-letter, блокировкой SSRF (DNS rebinding, IPv4/IPv6 приватные сети), гонками доставки и 24 рисками в каталоге risk-audit:v2.',
  },
  'sdlc-deep': {
    id: 'sdlc-deep',
    term: 'sdlc-deep',
    short: 'Строгий 9-аспектный SDLC-флоу',
    definition:
      'Схема v3, где план проверяют 9 профильных ревьюеров (БД, безопасность, UI 390px, тесты, YAGNI и др.), а реализация дробится на мелкие волны.',
  },
  'sdlc-free': {
    id: 'sdlc-free',
    term: 'sdlc-free',
    short: 'Компактный свободный SDLC-флоу',
    definition:
      'Упрощённая схема: планировщик сам выбирает число работ (обычно 9–18), а вместо 9 узких ревьюеров идёт одна общая проверка плана.',
  },
  'sdlc-balanced': {
    id: 'sdlc-balanced',
    term: 'sdlc-balanced',
    short: 'Сбалансированный SDLC-флоу (vNext)',
    definition:
      'Переработка sdlc-deep: критерии аспектного ревью передаются через контекст-паки, а число работ падает на 25–57%, убирая перерасход uncached-токенов.',
  },
  judge: {
    id: 'judge',
    term: 'Judge (LLM-судья)',
    short: 'Внешний аудитор кода и логов',
    definition:
      'Модель, которая после прогона читает git diff, итоги 8 проверок и логи всех стадий (specify, plan, code) и выставляет баллы по 20 критериям.',
  },
  consensus: {
    id: 'consensus',
    term: 'Консенсус (3J / 1J)',
    short: 'Среднее трёх судей (Claude, Codex, Agy)',
    definition:
      'На L4, L5, в L3 (Balanced v2) и во всей новой линейке risk-audit (v1, v2 и v2.1) каждый прогон оценивают три разных семейства (Claude, Codex gpt-6.2-sol и Agy gemini-4-neon), консенсус — их среднее. На ранних L2 и L3 (direct) судил один нейтральный Claude.',
  },
  outcome: {
    id: 'outcome',
    term: 'Outcome Score (60%)',
    short: 'Оценка итогового кода и тестов',
    definition:
      '60% итогового балла Combined: работают ли контракты, хватает ли тестов, нет ли регрессий, дыр безопасности и мусора в HEAD.',
  },
  'flow-score': {
    id: 'flow-score',
    term: 'Flow Score (40%)',
    short: 'Оценка хода планирования и волн',
    definition:
      '40% итогового балла Combined: качество specify и plan, точность контекста для воркеров, порядок на волнах и число ремонтов.',
  },
  combined: {
    id: 'combined',
    term: 'Combined Score',
    short: 'Итоговый балл (0.6×Outcome + 0.4×Flow)',
    definition:
      'Общий балл прогона по шкале 0–100: 60% веса приходится на готовый код и тесты, 40% — на аккуратность стадий.',
  },
  'essential-gate': {
    id: 'essential-gate',
    term: 'Essential Gate',
    short: 'Отсечка обязательных требований (PASS/FAIL)',
    definition:
      'Жёсткая проверка базы (рабочий код, все 8 чеков, основные контракты). Если хотя бы один essential-критерий провален, прогон получает FAIL при любом среднем балле.',
  },
  'uncached-input': {
    id: 'uncached-input',
    term: 'Uncached Input',
    short: 'Входные токены без учёта prompt-кэша',
    definition:
      'Реально прочитанные заново токены: для Codex (и новых прогонов Agy в risk-audit:v1 / v2 / v2.1, где inputTokens включает кэш) считаем как inputTokens − cacheReadTokens. В исторических direct-прогонах Agy поле inputTokens уже приходило без кэша.',
  },
  'cache-hit': {
    id: 'cache-hit',
    term: 'Cache Hit %',
    short: 'Доля входа из prompt-кэша',
    definition:
      'Процент входных токенов из префикс-кэша (cacheRead / (uncached + cacheRead)). На длинных волнах доля 91–97% сильно снижает стоимость.',
  },
  works: {
    id: 'works',
    term: 'Works (работы DAG)',
    short: 'Число запусков воркеров в графе',
    definition:
      'Сколько всего задач запустил dd-flow на всех стадиях (specify, plan, ревью, code, reduce и ремонт). Показывает, насколько мелко порезан план.',
  },
  repairs: {
    id: 'repairs',
    term: 'Repairs (раунды ремонта)',
    short: 'Внеплановые починки после ревью или чеков',
    definition:
      'Сколько раз приходилось доделывать код после падения test/lint/typecheck, конфликта при слиянии или замечания ревьюера.',
  },
  hitl: {
    id: 'hitl',
    term: 'HITL (Human-in-the-Loop)',
    short: 'Вопросы к ТЗ на стадии specify',
    definition:
      'Пауза перед планированием: модель задаёт вопросы по неясным местам ТЗ, а в бенчмарке на них отвечает эталонный авто-резолвер кейса.',
  },
  'shared-fork': {
    id: 'shared-fork',
    term: 'shared-fork',
    short: 'Форк сессий Codex для сохранения кэша',
    definition:
      'После прогрева общего контекста воркеры Codex ответвляются (fork) от одной базовой сессии, поэтому Cache Hit держится на уровне 92–97%.',
  },
  'per-work-reuse': {
    id: 'per-work-reuse',
    term: 'per-work-reuse',
    short: 'Повторное использование сессий Agy по ролям',
    definition:
      'В Agy (Gemini) воркеры изолированы по типам задач и переиспользуют сессии внутри волны, чтобы не тянуть чужой контекст.',
  },
  'mbb-v3': {
    id: 'mbb-v3',
    term: 'MBB v3 (.memory-bank)',
    short: 'База знаний репозитория',
    definition:
      'Папка .memory-bank/ (архитектура, roadmap, сценарии приёмки, контракты API). Линтер mb-lint проверяет её среди 8 обязательных чеков.',
  },
  yagni: {
    id: 'yagni',
    term: 'YAGNI / Scope Discipline',
    short: 'Ничего лишнего сверх задачи',
    definition:
      'Проверка чистоты патча: нет ли мусорных файлов вроде output.json в корне, лишних правок и раздутого бойлерплейта.',
  },
  '40p01': {
    id: '40p01',
    term: 'Deadlock 40P01',
    short: 'Взаимная блокировка строк PostgreSQL',
    definition:
      'Ловушка L4: если один запрос блокирует workspace → invitation, а другой наоборот invitation → workspace, под параллельной нагрузкой Postgres роняет транзакцию с кодом 40P01.',
  },
  'for-update': {
    id: 'for-update',
    term: 'SELECT ... FOR UPDATE',
    short: 'Блокировка строк в транзакции БД',
    definition:
      'SQL-инструкция, которая выстраивает в очередь параллельные попытки принять или отозвать один и тот же токен (Promise.all race-тесты в L4).',
  },
  spearman: {
    id: 'spearman',
    term: 'Spearman ρ',
    short: 'Ранговая корреляция судей',
    definition:
      'Коэффициент от −1 до +1, показывающий близость расстановки мест у двух судей. В базовом срезе direct (33 прогона PASS+FAIL) ρ держится на уровне 0.80–0.87 (по всем 97 тройкам — 0.84–0.92).',
  },
  kendall: {
    id: 'kendall',
    term: 'Kendall τ',
    short: 'Попарная согласованность рангов',
    definition:
      'Доля пар моделей, которые два судьи расставили в одном и том же порядке, без чувствительности к выбросам.',
  },
  mad: {
    id: 'mad',
    term: 'MAD (Mean |Δ|)',
    short: 'Среднее расхождение оценок двух судей',
    definition:
      'Средняя разница по модулю |Оценка1 − Оценка2| в баллах. Показывает, на сколько пунктов в среднем расходятся двое судей.',
  },
  'self-bias': {
    id: 'self-bias',
    term: 'Self-Bias (семейный сдвиг)',
    short: 'Надбавка моделям своего семейства',
    definition:
      'Разница между (Судья − Claude) на «своих» моделях и на «чужих». В базовом срезе direct (33 L4) у Agy (Gemini) она равна +2.15..+2.17 п., у Codex — +1.88..+3.22 п.',
  },
  'discrimination-gap': {
    id: 'discrimination-gap',
    term: 'Discrimination Gap (PASS − FAIL)',
    short: 'Разрыв между рабочими и провальными прогонами',
    definition:
      'Разница среднего балла на PASS и FAIL. В базовом срезе direct (24 PASS vs 9 FAIL) Gap составляет 16.8 у Claude, 17.3 у Agy против 11.1 у Codex.',
  },
  pareto: {
    id: 'pareto',
    term: 'Фронт Парето',
    short: 'График «Качество (Y) против затрат (X)»',
    definition:
      'Показывает удачные точки в левом верхнем углу: высокий балл при минимуме времени, токенов или числа работ.',
  },
  whisker: {
    id: 'whisker',
    term: 'Min–Max Whisker',
    short: 'Разброс оценок трёх судей по каждому прогону',
    definition:
      'Отрезок от минимальной до максимальной оценки трёх судей для прогона; ромб отмечает среднее (консенсус).',
  },
  codex: {
    id: 'codex',
    term: 'Codex (OpenAI CLI)',
    short: 'Упряжка OpenAI для GPT-6 / Astra / Sol / Terra / Luna',
    definition:
      'CLI OpenAI с поддержкой shared-fork и уровней reasoning effort (low/high/xhigh/max). Держит кэш на уровне ~94% и пишет компактный output.',
  },
  agy: {
    id: 'agy',
    term: 'Agy (Antigravity CLI)',
    short: 'Упряжка Google для Gemini 4 (Neon / Hydrogen / Helium)',
    definition:
      'Среда Google Antigravity. На наших прогонах почти не уходит в repair-раунды (чаще всего 0) и проходит волны быстрее среднего L4 Codex.',
  },
  opencode: {
    id: 'opencode',
    term: 'OpenCode (OpenCode Go)',
    short: 'CLI-упряжка с подпиской Go для DeepSeek, Kimi, SubQ Savant, Muse Ember и Hy4.1',
    definition:
      'Мультипровайдерный CLI с учётом точной ревизии модели (например rev 1214) и полным трекингом токенов (completeness: complete). Нейтральное семейство к тройке судей Claude/Codex/Agy.',
  },
  'deepseek-v41-flash': {
    id: 'deepseek-v41-flash',
    term: 'DeepSeek v4.1 Flash (rev 1214)',
    short: 'Лидер цена/качество на L3–L5 в OpenCode Go',
    definition:
      'Модель opencode-go/deepseek-v4.1-flash (ревизия 1214, усилия high и max). Тарифы API: $0.15 in / $0.003 cache / $0.60 out за 1M. На L4 balanced@2.4 max взяла 87.5 3J (3/3 Ess, 0 crit, ~$0.38), на L5 balanced@2.4 — 81.6 3J (~$1.08, паритет с Codex sol-terra за ~$9.89).',
  },
  'hy41-flash': {
    id: 'hy41-flash',
    term: 'Hy4.1 Flash (high)',
    short: 'Ультра-дешёвая модель в OpenCode Go ($0.07/$0.281)',
    definition:
      'Модель opencode-go/hy4-flash с тарифом $0.07 in / $0.003 cache / $0.281 out за 1M. Ультранизкая цена ($0.14–$0.35, но дороже Muse Ember 1.1 $0.11–$0.38 на тех же ячейках) и слабый риск-профиль (L4: 76.8–77.8, L5 balanced: 78.8 и 5 critical, 1/3 Ess).',
  },
  'kimi-k32-flash': {
    id: 'kimi-k32-flash',
    term: 'Kimi K3.2 Flash (max)',
    short: 'Тяжёлая reasoning-модель в OpenCode Go ($0.30/$1.20)',
    definition:
      'Модель opencode-go/kimi-k3.2-flash (усилие max) с тарифом $0.30 in / $0.006 cache / $1.20 out за 1M. Закрыла 4/4 (8/8 PASS): L5 balanced@2.4 взяла #4 (#3 среди balanced / #2 среди bal@2.4, 82.3 3J, 9/24, 1 crit CONC-03, 0 ремонтов, 161.6M tok, 209.5м, ≈$5.45), L5 free@1.0 — 80.7 3J (12/24, 3 crit, 115.6M* tok, 156.4м, ≈$4.41*).',
  },
  'subq-savant-15': {
    id: 'subq-savant-15',
    term: 'SubQ Savant 1.5 (max)',
    short: 'Лидер L5 v2 (85.1 3J, 1 crit) в OpenCode Go (4M контекст, $0.10/$0.50)',
    definition:
      'Модель opencode-go/subq-savant-1.5 (варианты low/high/max, контекст 4M, тариф $0.10 in / $0.01 cache / $0.50 out за 1M; на OpenRouter вдвое дешевле). Закрыла 4/4 (8/8 PASS, 0 сбоев и ретраев, ≈$6.43 суммарно): L5 balanced@2.4 вышла на #1 в L5 v2 (85.1 3J, YNY, 8/24, 1 crit SSRF-02, 204.8м, 140.02M tok, $2.71), L5 free@1.0 — 80.0 3J (10/24, 2 crit, 185.5м, 143.43M tok, $2.47), L4 balanced@2.4 — 86.5 3J (YYY, 10/26, 0 crit, 58.7м, $0.69), L4 free@1.0 — 84.9 3J (YNY, 8/26, 0 crit даже на free, 61.6м, $0.56).',
  },
  'muse-ember-11': {
    id: 'muse-ember-11',
    term: 'Muse Ember 1.1 (max)',
    short: 'Самая быстрая и ультрабюджетная модель в OpenCode Go ($0.07/$0.35)',
    definition:
      'Модель opencode-go/muse-ember-1.1 (усилие max) с тарифом $0.07 in / $0.002 cache / $0.35 out за 1M. Закрыла 4/4 (8/8 PASS) за 15.1–36.9м и ≈$0.90 суммарного API-эквивалента: L4 free 85.9 3J (8/26, 0 crit, 15.1м, ≈$0.15), L4 balanced@2.4 80.6 3J (16/26, 2 crit, 15.8м, ≈$0.11), L5 balanced@2.4 77.3 3J (13/24, 2 crit, 29.0м, ≈$0.26 — рекорд скорости и цены L5), L5 free@1.0 73.3 3J (15/24, 4 crit, 36.9м, ≈$0.38).',
  },
  helium: {
    id: 'helium',
    term: 'Gemini 4 Helium',
    short: 'Экономичный аналог Gemini 4 Hydrogen в Agy',
    definition:
      'Модель gemini-helium-xhigh (без -4- в ID): в полной 3D-матрице L2/L3/L4 (12 ячеек, 36 вердиктов) обошла Hydrogen XHigh на +0.44 3J и +1.23 Outcome (18/18 vs 16/18 Essential, −18.4% рисков), потратив на 36.9% меньше total токенов (9.80M vs 15.54M), но с +20.8% uncached (1.33M vs 1.10M) из-за большего графа работ (15.5 vs 12.0) и cache 85–88% vs 92–94%.',
  },
  'neon-xhigh': {
    id: 'neon-xhigh',
    term: 'Gemini 4 Neon XHigh',
    short: 'Усиленный планировщик в серии 3+3',
    definition:
      'Режим gemini-4-neon-xhigh на стадиях specify/plan поверх воркера Helium XHigh. В контролируемом прогоне 3+3 на L4 дал +0.78 3J (+1.53 на стадии Plan, +3.10 у Claude) и 8/9 vs 7/9 Essential, но увеличил время на +58.2%, total токены на +61.3% и reasoning на +81.0%.',
  },
  'risk-catalog': {
    id: 'risk-catalog',
    term: 'Risk Catalog (Memory Bank)',
    short: 'Структурированный каталог рисков по доменам',
    definition:
      'База рисков кейса в формате Memory Bank (index.md + файлы доменов): L2 v1 — 14 рисков (3 домена), L3 v1 — 21 риск (4 домена), L4 v2.1 — 26 рисков (4 домена), L5 v2 — 24 риска (6 доменов). Позволяет аудитору проверять каждый риск до судейства.',
  },
  'risk-audit': {
    id: 'risk-audit',
    term: 'Domain Risk Audit (v1 / v2 / v2.1)',
    short: 'Независимая проверка каталога рисков по доменам',
    definition:
      'Предварительный прогон аудитора (codex:gpt-6.2-sol@high) по каталогу рисков до судейства: L2 v1 (14 рисков), L3 v1 (21 риск), L4 v2 (25 рисков), откалиброванный L4 v2.1 (26 рисков) и L5 v2 (24 риска по crypto/SSRF/concurrency/domain/ops/plan).',
  },
  'judging-scheme': {
    id: 'judging-scheme',
    term: 'Схема судейства (direct / v1 / v2 / v2.1)',
    short: 'Версия линейки оценки в benchmarks.jsonl',
    definition:
      'direct — классическое судейство по рубрике без аудита рисков. risk-audit:v2 (25 рисков L4 / 24 риска L5), risk-audit:v2.1 (откалиброванные 26 рисков L4) и risk-audit:v1 (14 рисков L2 / 21 риск L3) — отдельные линейки поверх доменного аудита; хранятся и сравниваются раздельно.',
  },
  head: {
    id: 'head',
    term: 'HEAD репозитория',
    short: 'Итоговый коммит кандидата в git',
    definition:
      'Если стадия reduce не собрала ветки за лимит попыток (как в историческом Wave 5 FAIL), HEAD остаётся на baseCommit, даже когда код сохранился в черновых бандлах.',
  },
  'gpt-61-terra': {
    id: 'gpt-61-terra',
    term: 'GPT-6.1 Terra (xhigh)',
    short: 'Средняя рабочая модель Codex ($1/$0.05/$5)',
    definition:
      'Модель gpt-6.1-terra в Codex ($1.00 in / $0.05 cache / $5.00 out за 1M). Закрыла 4/4 PASS: L4 bal@2.4 — 88.0 3J (YYY, 10/26, 0 crit, $1.19 — #1 single-model balanced на L4 v2.1), L4 free — 82.7 (YYY, $1.04), L5 bal@2.4 r2 — 80.5 (YNY, 11/24, 2 crit, 55.0м, 20.82M tok, $3.07; после фикса HITL-дефолтов, r1 ушёл в HITL-петлю на 0015-plan), L5 free — 78.1 (YNY, 47.0м, 12.36M tok — мин. объём на L5, $1.78).',
  },
  'gpt-6-luna': {
    id: 'gpt-6-luna',
    term: 'GPT-6 Luna (max)',
    short: 'Ультрабюджетная модель Codex ($0.10/$0.01/$0.50)',
    definition:
      'Модель gpt-6-luna в Codex с честным effort max ($0.10 in / $0.01 cache / $0.50 out за 1M, после снятия clamp max→xhigh в dd-harness). Закрыла 4/4 (8/8 PASS, ≈$2.24 суммарно): L4 84.1 bal (YYY, $0.43) / 80.0 free ($0.28), L5 79.8 free ($0.77*) / 79.2 bal ($0.76*) при ~139м на L5.',
  },
}
