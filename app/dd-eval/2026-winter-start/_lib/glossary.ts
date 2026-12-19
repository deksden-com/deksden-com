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
      'Скрипт, который прогоняет задачи L1–L4 в отдельных git worktree с PostgreSQL, запускает 8 проверок и отдаёт код с логами судьям.',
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
      'На L4 и в L3 (Balanced v2) каждый прогон оценивают три разных семейства (Claude, Codex gpt-6.2-sol и Agy gemini-4-neon), консенсус — их среднее. На L2 и ранних L3 судил один нейтральный Claude.',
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
      'Реально прочитанные заново токены: для Codex (и новых прогонов Agy в risk-audit:v2, где inputTokens включает кэш) считаем как inputTokens − cacheReadTokens. В исторических direct-прогонах Agy поле inputTokens уже приходило без кэша.',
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
      'Коэффициент от −1 до +1, показывающий близость расстановки мест у двух судей. На 33 прогонах PASS+FAIL ρ держится на уровне 0.80–0.87.',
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
      'Разница между (Судья − Claude) на «своих» моделях и на «чужих». У Agy (Gemini) она равна +2.15..+2.17 п., у Codex — +1.88..+3.22 п.',
  },
  'discrimination-gap': {
    id: 'discrimination-gap',
    term: 'Discrimination Gap (PASS − FAIL)',
    short: 'Разрыв между рабочими и провальными прогонами',
    definition:
      'Разница среднего балла на 24 PASS и 9 FAIL. Чем больше Gap (16.8 у Claude, 17.3 у Agy против 11.1 у Codex), тем заметнее брак в оценках.',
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
      'CLI OpenAI с поддержкой shared-fork и уровней reasoning effort (low/high/xhigh). Держит кэш на уровне ~94% и пишет компактный output.',
  },
  agy: {
    id: 'agy',
    term: 'Agy (Antigravity CLI)',
    short: 'Упряжка Google для Gemini 4 (Neon / Hydrogen / Helium)',
    definition:
      'Среда Google Antigravity. На наших прогонах почти не уходит в repair-раунды (чаще всего 0) и проходит волны быстрее среднего L4 Codex.',
  },
  helium: {
    id: 'helium',
    term: 'Gemini 4 Helium',
    short: 'Экономичный аналог Gemini 4 Hydrogen в Agy',
    definition:
      'Модель gemini-helium-xhigh (без -4- в ID): на L4 показала паритет по качеству с Hydrogen XHigh (86.9–87.2 vs 86.2–87.9), тратя на 30–35% меньше total токенов, но с меньшим cache hit (85–86% vs 92%).',
  },
  'risk-audit': {
    id: 'risk-audit',
    term: 'Domain Risk Audit (v2)',
    short: 'Независимая проверка 25 рисков по 4 доменам',
    definition:
      'Отдельный мини-прогон аудитора (codex:gpt-6.2-sol@high) по каталогу рисков L4 (security, concurrency, frontend-ux, planning-and-verify) до судейства. Передаёт судьям факты с file:line и ловит пропуски жёстче, чем прямое судейство direct.',
  },
  'judging-scheme': {
    id: 'judging-scheme',
    term: 'Схема судейства (direct / risk-audit:v2)',
    short: 'Версия линейки оценки в benchmarks.jsonl',
    definition:
      'direct — классическое судейство по рубрике и golden set без предварительного доменного аудита. risk-audit:v2 — судейство поверх 25-пунктового аудита рисков; даёт оценки примерно на 3–5 п. строже и хранится отдельно от direct.',
  },
  head: {
    id: 'head',
    term: 'HEAD репозитория',
    short: 'Итоговый коммит кандидата в git',
    definition:
      'Если стадия reduce не собрала ветки за лимит попыток (как в историческом Wave 5 FAIL), HEAD остаётся на baseCommit, даже когда код сохранился в черновых бандлах.',
  },
}
