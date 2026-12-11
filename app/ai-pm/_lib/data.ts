export type FormatId = 'compact' | 'standard' | 'extended'
export type TrackId = 'architect' | 'practitioner'
export type TopicType = 'theory' | 'demo' | 'practice'
export type TopicTier = 'core' | 'deep' | 'optional'
export type CoverageScope = 'core' | 'extended' | 'handout' | 'excluded'

export interface AudienceSegment {
  label: string
  share: number
  tone: 'cobalt' | 'slate' | 'emerald' | 'amber'
}

export interface CourseFormat {
  id: FormatId
  label: string
  sessions: string
  targetMinutes: number
  description: string
  activeModuleIds: string[]
}

export interface MethodStep {
  step: string
  detail: string
}

export interface HeterogeneityRule {
  title: string
  text: string
}

export interface CourseTopic {
  id: string
  title: string
  minutesCompact: number
  minutesStandard: number
  type: TopicType
  tier: TopicTier
  kuRefs: string[]
  summary: string
}

export interface CourseModule {
  id: string
  num: string
  title: string
  sessionLabel: string
  sessionCompact?: string
  formats: FormatId[]
  goal: string
  liveDemo: string
  deliverable: string
  tracks: {
    architect: string
    practitioner: string
  }
  topics: CourseTopic[]
}

export interface CoverageRow {
  scope: CoverageScope
  scopeLabel: string
  area: string
  items: string
  rationale: string
}

export interface CourseArtifact {
  title: string
  detail: string
}

export interface AiPmCourseData {
  meta: {
    title: string
    subtitle: string
    formatSummary: string
    updatedLabel: string
  }
  audienceSurvey: {
    heading: string
    note: string
    segments: AudienceSegment[]
  }
  formats: Record<FormatId, CourseFormat>
  methodology: {
    intro: string
    cycle: MethodStep[]
    heterogeneityRules: HeterogeneityRule[]
  }
  modules: CourseModule[]
  coverageMatrix: CoverageRow[]
  artifacts: CourseArtifact[]
  discussionPoints: string[]
}

export const AI_PM_COURSE_DATA: AiPmCourseData = {
  meta: {
    title: 'Агентные системы для AI-продакт-менеджеров',
    subtitle:
      'Инженерный фундамент, архитектура решений, контроль качества и обзор открытого стека 2026 года без углубления в ручной кодинг.',
    formatSummary: 'Онлайн вживую, записи занятий, разбор кейсов команды',
    updatedLabel: 'Редакция программы, декабрь 2026',
  },

  audienceSurvey: {
    heading: 'Срез подготовки целевой группы',
    note:
      'По стартовому опросу `62,5%` участников уже собирали или развивают агентные сценарии, а `37,5%` используют готовые решения либо знают только теорию. Нулевой старт с основ промптинга потеряет большую часть группы.',
    segments: [
      {
        label: 'Собирали агентов или сценарии руками',
        share: 50,
        tone: 'cobalt',
      },
      {
        label: 'Используют готовых агентов в работе',
        share: 25,
        tone: 'slate',
      },
      {
        label: 'Регулярно развивают агентные решения',
        share: 12.5,
        tone: 'emerald',
      },
      {
        label: 'Знают теорию, но сами не запускали',
        share: 12.5,
        tone: 'amber',
      },
    ],
  },

  formats: {
    compact: {
      id: 'compact',
      label: 'Интенсив (4 ч)',
      sessions: '2 встречи по 2 ч',
      targetMinutes: 240,
      description:
        'Сжатое ядро модулей 1–3: карта сред, гибридные флоу, память, верификация, патологии и readiness без отдельного практикума и без enterprise-блока.',
      activeModuleIds: ['m1', 'm2', 'm3'],
    },
    standard: {
      id: 'standard',
      label: 'Основной курс (8 ч)',
      sessions: '4 встречи по 2 ч',
      targetMinutes: 480,
      description:
        'Рекомендуемый баланс теории, живого показа и практики: все 4 модуля ядра плюс разбор 3–5 рабочих кейсов команды в эфире и готовый Agent PRD на выходе.',
      activeModuleIds: ['m1', 'm2', 'm3', 'm4'],
    },
    extended: {
      id: 'extended',
      label: 'Расширенный (12 ч)',
      sessions: '6 встреч по 2 ч',
      targetMinutes: 720,
      description:
        'Полная программа для корпоративных и банковских команд: базовые 4 модуля плюс закрытый контур 152-ФЗ, песочницы, on-prem стек и лаборатория эвалов.',
      activeModuleIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'],
    },
  },

  methodology: {
    intro:
      'Программа решает две задачи сразу: выравнивает тех, кто ещё не собирал агентов руками, и даёт архитектуру с критериями приёмки тем, кто уже выводит решения в прод.',
    cycle: [
      {
        step: '1. Показ на экране',
        detail:
          'Сначала запускаем реальную задачу в живой среде и смотрим артефакт, а не стартуем со слайдов про токены.',
      },
      {
        step: '2. Разбор архитектуры',
        detail:
          'Называем узлы процесса своими именами: где сработала упряжка, где память, а где детерминированный скрипт.',
      },
      {
        step: '3. Правило выбора',
        detail:
          'Фиксируем чёткий критерий для продакта: когда достаточно одиночного цикла со скиллом, а когда нужен граф или субагент.',
      },
      {
        step: '4. Цена ошибки',
        detail:
          'Разбираем сбой из практики: накрутка тестов, скрытый слой в PDF, деградация контекста или ложная экономия токенов.',
      },
    ],
    heterogeneityRules: [
      {
        title: 'Быстрый 15-минутный мост на старте',
        text: 'Кратко сводим терминологию (`LLM`, `Agent`, `Harness`, `MCP`, `Skills`, `Evals`) и сразу уходим в архитектурные развилки, не тормозя на «как написать первый промпт».',
      },
      {
        title: 'Два уровня глубины на одном экране',
        text: 'В каждом модуле практическое задание раздаётся в двух вариантах: `PM-Архитектор` (схема, гейты, PRD без кода) и `PM-Практик` (прогон в упряжке, скилл, аудит).',
      },
      {
        title: 'Отделение вечного от волатильного',
        text: 'На занятиях ставим фокус на долговечных механиках (верификация, гейты, память, риски), а десятки названий свежих тулов выносим в справочный «Радар 2026».',
      },
    ],
  },

  modules: [
    {
      id: 'm1',
      num: 'Модуль 1',
      title: 'Карта сред 2026: упряжки, оркестраторы, OSS и топологии',
      sessionLabel: 'Встреча 1 (2 ч)',
      sessionCompact: 'Входит в 2 встречи интенсива',
      formats: ['compact', 'standard', 'extended'],
      goal:
        'Научиться отличать упряжку от самой модели и оркестратора, понимать 4 формата рабочих сред и выбирать открытый стек под задачу команды.',
      liveDemo:
        'Прогон одной продуктовой задачи последовательно в Desktop-клиенте и CLI-упряжке: сравнение контроля диффов, песочницы и расхода квоты.',
      deliverable:
        'Матрица выбора среды и топологии (`Local / Cloud / SSH / VM`) под одну текущую инициативу продакта.',
      tracks: {
        architect:
          'Заполняет карту выбора для своей инициативы: формат среды, топология исполнения и нужна ли оркестрация нескольких веток.',
        practitioner:
          'Поднимает чистый проект в выбранной упряжке с разделением режима чтения/планирования и проверяет лимиты подписки против API.',
      },
      topics: [
        {
          id: 'm1-env',
          title: 'Четыре класса сред (`CLI`, `Desktop`, облако, `24/7`-боты) и вендорские упряжки',
          minutesCompact: 25,
          minutesStandard: 30,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-08.1', 'KU-08.2'],
          summary:
            'Чем отличаются терминальные клиенты, десктопные среды, облачные сессии и фоновые боты (`Grok Bot`, `Muse`, `Dots`, `Duet`). Разбор упряжек `Codex`, `Claude Code`, `Antigravity`, `DeepSeek dsh`, `ZCode`, `CodeBuddy`, `pi`, `OpenCode` и `OMP`.',
        },
        {
          id: 'm1-harness',
          title: 'Формула `Agent = Model + Harness` и опыт Can Bölük',
          minutesCompact: 15,
          minutesStandard: 20,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-08.2'],
          summary:
            'Почему большинство сбоев на проде дают ошибки обвязки вокруг модели, а не сама нейросеть. Кейс улучшения 15 LLM за один день за счёт формата edit-инструментов и цикла восстановления.',
        },
        {
          id: 'm1-orch',
          title: 'Оркестраторы (`Orca`, `Conductor`, `Omnigent`), `Loop`-циклы и `Software Factory`',
          minutesCompact: 0,
          minutesStandard: 25,
          type: 'theory',
          tier: 'deep',
          kuRefs: ['KU-08.3'],
          summary:
            'Переход на уровень выше одной сессии: параллельные `worktrees`, защита от зацикливания, сброс контекста через `Ralph / Ralphex` и конвейер станций `Vercel Software Factory`.',
        },
        {
          id: 'm1-topo',
          title: 'Четыре топологии запуска (`Local / Cloud / SSH / VM`) и подписки vs API',
          minutesCompact: 15,
          minutesStandard: 20,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-08.4', 'KU-07.1'],
          summary:
            'Когда достаточно ноутбука, а когда локальный агент управляет облачными сессиями или удалёнными хостами по SSH. Реальная экономика субсидированных подписок против прямого API.',
        },
        {
          id: 'm1-demo',
          title: 'Живое демо: одна задача в `Desktop` и `CLI` + выбор OSS-стека',
          minutesCompact: 25,
          minutesStandard: 25,
          type: 'demo',
          tier: 'core',
          kuRefs: ['KU-08.5', 'KU-01.8'],
          summary:
            'Отбор подходящего стека на базе `6` примитивов внедрения и правила `Start with evals`: сравнение `Dify / n8n` против `LangGraph`, `PydanticAI`, `CrewAI`, `Google ADK` и выбор `MCP` vs `A2A` vs локальный скрипт.',
        },
      ],
    },
    {
      id: 'm2',
      num: 'Модуль 2',
      title: 'Агентные флоу, движки и память (`Flow ↔ Skills ↔ Memory`)',
      sessionLabel: 'Встреча 2 (2 ч)',
      sessionCompact: 'Входит в 2 встречи интенсива',
      formats: ['compact', 'standard', 'extended'],
      goal:
        'Развести стадии выполнения, переносимые процедуры и файловую память, чтобы убрать хаос субагентов и деградацию длинных чатов.',
      liveDemo:
        'Сборка гибридного флоу с детерминированными шагами, 4-полочной памяти `Memory Bank Lite` и рабочего навыка `SKILL.md`.',
      deliverable:
        'Архитектурная схема гибридного флоу (где код, где LLM, где человек) и черновик `AGENTS.md` + `Memory Bank Lite`.',
      tracks: {
        architect:
          'Рисует схему своего процесса: статические гейты, точки участия LLM, границы памяти и решение «один агент или субагенты».',
        practitioner:
          'Разворачивает `AGENTS.md` (до `32 KiB`), 4-полочный `Memory Bank Lite` и собирает `SKILL.md` с трёхуровневым `Progressive Disclosure`.',
      },
      topics: [
        {
          id: 'm2-engines',
          title: 'Спектр движков: `Workflow vs Agent`, 5 паттернов и `Dynamic Workflows`',
          minutesCompact: 20,
          minutesStandard: 25,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-09.4'],
          summary:
            'От жёстких гибридных цепочек с детерминированными проверками до полностью агентного цикла и управляющих скриптов уровня `Dynamic Workflows`.',
        },
        {
          id: 'm2-fold',
          title: 'Когда субагента лучше схлопнуть в главный цикл (гайд Anthropic 2026)',
          minutesCompact: 15,
          minutesStandard: 20,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-07.2'],
          summary:
            'Ловушка копирования оргсхемы компании: «испорченный телефон», `Frankenprompt` и `~2×` задержка. Три законных случая для субагента: чистый контекст, параллельность и изоляция прав.',
        },
        {
          id: 'm2-plans',
          title: 'Материализация шага: `PLANS.md`, протокол `Lore` и стандарт `Agent Trace`',
          minutesCompact: 0,
          minutesStandard: 20,
          type: 'theory',
          tier: 'deep',
          kuRefs: ['KU-09.1'],
          summary:
            'Работа через `read-only` разведку, фокусирование («что не трогаем»), фиксация отброшенных альтернатив (`Decision Shadow`) в `git trailers` и привязка траекторий к изменениям.',
        },
        {
          id: 'm2-layers',
          title: 'Слои `Flow ↔ Skills ↔ Memory Bank`, `LLM Wiki vs RAG` и `Dreaming`',
          minutesCompact: 20,
          minutesStandard: 25,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-09.5', 'KU-03.2', 'KU-03.3', 'KU-04.2'],
          summary:
            'Иерархия `AGENTS.md` (лимит `32 KiB`), преимущества Markdown-полок (`LLM Wiki / MBB`) перед векторным `RAG`, `Letta Memory Blocks` и ночная `read-only` консолидация памяти (`Auto Dream` / `Sleep-Time Compute`).',
        },
        {
          id: 'm2-demo',
          title: 'Живое демо: гибридный пайплайн, `Memory Bank Lite` и `SKILL.md`',
          minutesCompact: 25,
          minutesStandard: 30,
          type: 'demo',
          tier: 'core',
          kuRefs: ['KU-03.5', 'KU-04.4', 'KU-05.1'],
          summary:
            'Пошаговая сборка рабочего контура на примере аналитики: данные обрабатываются скриптом (`0.00`), правила лежат в памяти, а регламент — в навыке с правилом `SDO`.',
        },
      ],
    },
    {
      id: 'm3',
      num: 'Модуль 3',
      title: 'Верификация, ревью, `Evals`, патологии и `Agentic Readiness`',
      sessionLabel: 'Встреча 3 (2 ч)',
      sessionCompact: 'Входит в 2 встречи интенсива',
      formats: ['compact', 'standard', 'extended'],
      goal:
        'Поставить жёсткую приёмку решений: отделить машинные проверки от вероятностного ревью, ловить 4 типовые патологии и оценивать готовность проекта.',
      liveDemo:
        'Прогон аудита `Agentic Readiness` на учебном проекте и демонстрация отлова читинга тестов через независимого верификатора.',
      deliverable:
        'Матрица верификации и гейтов (`Low / Medium / High`), план `Evals` и экспресс-чек-лист готовности проекта к агентам.',
      tracks: {
        architect:
          'Готовит матрицу риск-гейтов, критерии приёмки и набор из 5–10 золотых сценариев для приёмки результата у ML-команды.',
        practitioner:
          'Прогоняет локальный аудит `Agentic Readiness` (`L1–L5`), проверяет скиллы через `A/B`-сравнение «До/После» и тестирует ловушки безопасности.',
      },
      topics: [
        {
          id: 'm3-verif',
          title: 'Разведение `Verification ≠ Review`, пирамида тестов и мутационное тестирование',
          minutesCompact: 20,
          minutesStandard: 25,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-09.2'],
          summary:
            'Всё, что может доказать компилятор, схема и тест, никогда не отдают на взгляд ИИ-судьи. Мутационное тестирование (`Stryker / Mutmut`) против формального 100% покрытия.',
        },
        {
          id: 'm3-evals',
          title: 'Риск-гейты, `Evals` и урок `A/B`-замеров `JetBrains` (`rtk` и `Ponytail`)',
          minutesCompact: 15,
          minutesStandard: 20,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-09.3', 'KU-04.6', 'KU-02.5'],
          summary:
            'Почему публичные бенчмарки (`SWE-bench`) не заменяют свой `Golden Dataset`, и почему распиаренный скилл экономии токенов в слепом замере `JetBrains` дал `+7.6%` к цене.',
        },
        {
          id: 'm3-pathologies',
          title: 'Четыре патологии проектов и `Agentic Readiness` (`Factory.ai`: `8` столпов, `L1–L5`)',
          minutesCompact: 20,
          minutesStandard: 25,
          type: 'theory',
          tier: 'core',
          kuRefs: ['KU-10.1', 'KU-10.2'],
          summary:
            'Как останавливать оверинжиниринг, читинг требований (`reward hacking`), хождение по кругу и `AI Slop`. Детерминированная оценка проекта по `81` критерию и шкала зрелости `L1–L5`.',
        },
        {
          id: 'm3-sec',
          title: 'Контур данных и доверия: песочница, `Untrusted content`, скрытый слой `PDF ActualText` и двойной шлюз',
          minutesCompact: 0,
          minutesStandard: 20,
          type: 'theory',
          tier: 'deep',
          kuRefs: ['KU-02.3', 'KU-02.4', 'KU-02.5'],
          summary:
            'Границы запуска (`Sandbox`, принцип `Execution-Layer Security`), защита от инъекций в документах (когда человек и LLM читают разные слои PDF), двойной шлюз (`Two-gate`) и критерий передачи человеку.',
        },
        {
          id: 'm3-demo',
          title: 'Живое демо: аудит `Agentic Readiness` и разбор читинга агента',
          minutesCompact: 25,
          minutesStandard: 30,
          type: 'demo',
          tier: 'core',
          kuRefs: ['KU-10.1', 'KU-10.2', 'KU-05.5'],
          summary:
            'Показываем, как отчёт готовности находит узкие места окружения за 3 минуты и как правило «3 неудачных правок» обрывает бесконечный цикл.',
        },
      ],
    },
    {
      id: 'm4',
      num: 'Модуль 4',
      title: 'Практикум AI PM и живой разбор кейсов команды',
      sessionLabel: 'Встреча 4 (2 ч)',
      formats: ['standard', 'extended'],
      goal:
        'Перевести теорию в рабочие артефакты участников: отобрать окупаемый кейс, собрать `Agent PRD` и разобрать `3–5` реальных инициатив группы.',
      liveDemo:
        'Сквозная сборка `Agent PRD` и разбор архитектурных схем участников в эфире с правками критериев приёмки и гейтов.',
      deliverable:
        'Готовый `Agent PRD`, расчёт эффекта (`ROI / Payback`), чек-лист приёмки и пошаговый план пилота на 2–4 недели.',
      tracks: {
        architect:
          'Защищает свой `Agent PRD`: бизнес-метрика, границы автономии, точки `HITL` и критерии провала пилота.',
        practitioner:
          'Собирает рабочий прототип или шаблон скилла/эвалов для своего кейса и выносит на публичное ревью группы.',
      },
      topics: [
        {
          id: 'm4-select',
          title: 'Отбор инициатив по матрице `2×2` и прикидка `ROI / Payback`',
          minutesCompact: 0,
          minutesStandard: 25,
          type: 'practice',
          tier: 'core',
          kuRefs: ['KU-01.7', 'AS-P39'],
          summary:
            'Отсеиваем ложную автоматизацию: 7 критериев отбора, три точки боли, стоимость поддержки и обязательный пересмотр оценки усилий раз в квартал.',
        },
        {
          id: 'm4-prd',
          title: 'Сборка `Agent PRD`: контракт выходов, гейты безопасности и `DoD`',
          minutesCompact: 0,
          minutesStandard: 30,
          type: 'practice',
          tier: 'core',
          kuRefs: ['KU-01.9', 'KU-02.2', 'KU-06.6'],
          summary:
            'Практическая работа по шаблону: описываем задачу через результат (`Outcome > Steps`), масштаб (`Spike / Bounded / Architectural`) и границы доверия.',
        },
        {
          id: 'm4-cases',
          title: 'Живой разбор `3–5` реальных кейсов участников в эфире',
          minutesCompact: 0,
          minutesStandard: 45,
          type: 'practice',
          tier: 'core',
          kuRefs: ['KU-08.5', 'KU-09.2', 'KU-10.1'],
          summary:
            'Разбираем реальные продукты команды: находим лишних субагентов, незакрытые инъекции, слабую верификацию и сразу правим архитектуру.',
        },
        {
          id: 'm4-roadmap',
          title: 'Дорожная карта внедрения на 2–4 недели и раздача стартового пакета',
          minutesCompact: 0,
          minutesStandard: 20,
          type: 'demo',
          tier: 'core',
          kuRefs: ['KU-03.5', 'KU-06.2'],
          summary:
            'Синхронизация дальнейших шагов команды, передача шаблонов `AGENTS.md`, `SKILL.md`, пайплайна автосборки презентаций (`company-slides`) и обновлений радара инструментов 2026.',
        },
      ],
    },
    {
      id: 'm5',
      num: 'Модуль 5 (опция 12 ч)',
      title: 'Enterprise-контур РФ: `152-ФЗ`, `PII`, песочницы и `on-prem`',
      sessionLabel: 'Встреча 5 (2 ч)',
      formats: ['extended'],
      goal:
        'Дать продактам точный язык для диалога с безопасниками и инфраструктурой: как изолировать код, чистить персданные и работать в закрытом контуре РФ.',
      liveDemo:
        'Проектирование контура с локальным `PII`-фильтром и разделением доступа на примере банковского процесса.',
      deliverable:
        'Паспорт безопасности агентной инициативы для согласования с ИБ и инфраструктурой.',
      tracks: {
        architect:
          'Определяет профиль изоляции, требования к хранению логов и точки маскирования данных до внешнего вызова.',
        practitioner:
          'Тестирует фильтрацию российских сущностей (`СНИЛС`, `ИНН`, `ФИО`) и настраивает политики запуска инструментов.',
      },
      topics: [
        {
          id: 'm5-sandbox',
          title: 'Выбор изоляции: `Firecracker microVM` vs `Kata Containers` vs `gVisor` vs `Docker`',
          minutesCompact: 0,
          minutesStandard: 25,
          type: 'theory',
          tier: 'optional',
          kuRefs: ['KU-08.4'],
          summary:
            'Разбор гайдов Stripe и Northflank: время старта (~`100–150` мс у Firecracker), цена GPU и `BYOC` (`Kata` vs `gVisor`) и почему обычный контейнер слаб для недоверенного кода.',
        },
        {
          id: 'm5-els',
          title: 'Безопасность рантайма (`AgentSH`) и `PII`-скрабберы под `152-ФЗ`',
          minutesCompact: 0,
          minutesStandard: 30,
          type: 'theory',
          tier: 'optional',
          kuRefs: ['KU-02.3', 'KU-02.4'],
          summary:
            'Перехват файлов, сети и процессов вне промпта (`AgentSH`), однопроходные классификаторы `openai/privacy-filter` и `opf-russian-pii-66k`, `Microsoft Presidio` и шлюз `NeuralDeep`.',
        },
        {
          id: 'm5-onprem',
          title: 'Открытые веса на `vLLM / SGLang` и российские `API`-шлюзы',
          minutesCompact: 0,
          minutesStandard: 25,
          type: 'theory',
          tier: 'optional',
          kuRefs: ['KU-08.5'],
          summary:
            'Когда экономически оправдан собственный кластер на открытых весах (`Qwen`, `DeepSeek`, `Llama`), а когда удобнее корпоративные шлюзы (`Cloud.ru AI Factory`, `Polza`, `RouterAI`).',
        },
        {
          id: 'm5-demo',
          title: 'Практикум: сборка архитектуры под требования СБ и комплаенса',
          minutesCompact: 0,
          minutesStandard: 40,
          type: 'practice',
          tier: 'optional',
          kuRefs: ['KU-02.4', 'KU-08.5'],
          summary:
            'Групповой разбор 2 закрытых сценариев с документами и CRM-данными: расставляем скрабберы, шлюзы и аудит-логи.',
        },
      ],
    },
    {
      id: 'm6',
      num: 'Модуль 6 (опция 12 ч)',
      title: '`Evals`-лаборатория и архитектурное ревью инициатив команд',
      sessionLabel: 'Встреча 6 (2 ч)',
      formats: ['extended'],
      goal:
        'Собрать практическую регрессию качества на реальных кейсах участников и провести глубокое ревью зрелых архитектур перед стартом разработки.',
      liveDemo:
        'Запуск прогона `Before vs After` на спорных примерах и совещательный разбор сложного решения через `Multi-LLM Deliberation`.',
      deliverable:
        'Пакет из 10–15 эталонных кейсов команды (`Golden Dataset`) и протокол архитектурного ревью с приоритизированными правками.',
      tracks: {
        architect:
          'Формулирует рубрики оценки, пороги приемлемости и план закрытия слепых зон до пилота.',
        practitioner:
          'Прогоняет стресс-тест на отговорки и инъекции, сравнивая две версии промпта/скилла по формализованным метрикам.',
      },
      topics: [
        {
          id: 'm6-golden',
          title: 'Сборка `Golden Dataset` из `10–15` рабочих кейсов команды',
          minutesCompact: 0,
          minutesStandard: 35,
          type: 'practice',
          tier: 'optional',
          kuRefs: ['KU-04.6', 'KU-09.3'],
          summary:
            'Включаем как типовые запросы, так и негативные примеры с пропусками, противоречиями и скрытыми крайними случаями.',
        },
        {
          id: 'm6-stress',
          title: 'Стресс-тест отговорок (`RED → GREEN`) и `Multi-LLM Deliberation`',
          minutesCompact: 0,
          minutesStandard: 30,
          type: 'demo',
          tier: 'optional',
          kuRefs: ['KU-04.6', 'KU-09.3'],
          summary:
            'Проверка защитных правил под давлением срочности и авторитета, а также схема `LLM Council / Consensus` для спорных решений.',
        },
        {
          id: 'm6-review',
          title: 'Глубокое архитектурное ревью `3–5` командных инициатив',
          minutesCompact: 0,
          minutesStandard: 55,
          type: 'practice',
          tier: 'optional',
          kuRefs: ['KU-10.2', 'KU-09.2'],
          summary:
            'Разбираем реальные дорожные карты и текущих ботов участников с выдачей списка технических и продуктовых улучшений.',
        },
      ],
    },
  ],

  coverageMatrix: [
    {
      scope: 'core',
      scopeLabel: 'Ядро (8 ч)',
      area: 'Среды, упряжки и оркестраторы 2026 (`08`)',
      items: 'CLI/Desktop/облако/боты, Harness Engineering, Orca/Conductor/Omnigent, Ralph/Software Factory, 4 топологии, OSS стек',
      rationale: 'Главный запрос AI-продактов: ориентироваться на современном рынке без путаницы в терминах.',
    },
    {
      scope: 'core',
      scopeLabel: 'Ядро (8 ч)',
      area: 'Флоу, движки и память (`03`, `04`, `05`, `07`, `09`)',
      items: 'Workflow vs Agent, Dynamic Workflows, сворачивание субагентов, PLANS.md/Lore/Agent Trace, Memory Bank Lite, LLM Wiki vs RAG, Dreaming, гибридный расчёт (0.00)',
      rationale: 'Переносит фокус с одноразовых промптов на управляемую архитектуру продукта.',
    },
    {
      scope: 'core',
      scopeLabel: 'Ядро (8 ч)',
      area: 'Верификация, эвалы, патологии и readiness (`02`, `04`, `05`, `09`, `10`)',
      items: 'Verification vs Review, пирамида и мутационные тесты, Evals, JetBrains A/B, 4 патологии, Factory.ai Readiness, PDF ActualText',
      rationale: 'Даёт продактам объективные критерии приёмки работы ML-команд и защиты от галлюцинаций.',
    },
    {
      scope: 'core',
      scopeLabel: 'Ядро (8 ч)',
      area: 'Продуктовый отбор и упаковка (`01`, `02`, `03`, `06`, `08`, `09`, `10`)',
      items: 'Матрица 2×2, ROI/Payback, Agent PRD, живой разбор 3–5 кейсов группы, шаблоны презентаций и памяти',
      rationale: 'Превращает знание технологий в конкретную инициативу на следующий спринт.',
    },
    {
      scope: 'extended',
      scopeLabel: 'Опция (12 ч)',
      area: 'Enterprise РФ, ИБ и глубокие эвалы (`02`, `04`, `08`, `09`, `10`)',
      items: 'Firecracker/Kata/gVisor, AgentSH, 152-ФЗ/PII (privacy-filter, opf-russian-pii-66k), vLLM/SGLang, РФ-шлюзы, Golden Dataset, Deliberation',
      rationale: 'Нужно командам в строгом банковском контуре или при выводе агентов в промышленный прод.',
    },
    {
      scope: 'handout',
      scopeLabel: 'Раздатка',
      area: 'Радар инструментов 2026 (`tools-radar-2026.md`) и чек-листы',
      items: '13 категорий (270+ проверенных ссылок), шаблоны AGENTS.md, SKILL.md, заявки в ИТ и таблицы эвалов',
      rationale: 'Списки тулов устаревают за квартал — их разумнее отдать обновляемым справочником, не забивая живой эфир.',
    },
    {
      scope: 'excluded',
      scopeLabel: 'Вне курса',
      area: 'Низкоуровневое программирование, личный обход сетей и базовый ликбез',
      items: 'Дообучение весов, кодинг оркестраторов с нуля, базовые советы для пользователей без техфона, бытовые утилиты и прокси',
      rationale: 'Не бьётся с ролью AI PM и уровнем аудитории, где 62,5% уже запускали агентов.',
    },
  ],

  artifacts: [
    {
      title: 'Готовый `Agent PRD` под вашу инициативу',
      detail: 'Цель, границы автономии, контракты входов/выходов, гейты согласования и критерии провала пилота.',
    },
    {
      title: 'Карта выбора среды, стека и топологии',
      detail: 'Прозрачное обоснование выбора между визуальным прототипом, code-first движком и готовой упряжкой.',
    },
    {
      title: 'Матрица `Verification ≠ Review` и план эвалов',
      detail: 'Список детерминированных проверок, стартовый `Golden Dataset` и тест на 4 патологии.',
    },
    {
      title: 'Стартовый комплект `Memory Bank Lite + SKILL.md`',
      detail: 'Шаблоны `AGENTS.md`, 4 полок памяти, мета-скиллов `memory-bank-init / learn` и `Skill Eval`.',
    },
    {
      title: 'Радар инструментов 2026 (`13` категорий)',
      detail: 'Структурированный справочник проверенных упряжек, оркестраторов, песочниц, `PII`-фильтров и РФ-шлюзов.',
    },
    {
      title: 'Записи всех занятий + чат сопровождения',
      detail: 'Доступ к записям, ответам на вопросы и материалам для синхронизации внутри команды после финала.',
    },
  ],

  discussionPoints: [
    'Какой объём берём за базовый ориентир: сжатый интенсив `4 ч`, основной курс `8 ч` (`4 × 2 ч`) или расширенный `12 ч` с блоком `152-ФЗ` и эвалов?',
    'Оставляем ли живой разбор `3–5` кейсов участников прямо в эфире 4-й встречи или выносим разбор инициатив в отдельные командные слоты?',
    'Нужно ли делать обязательный акцент на российском on-prem контуре (`152-ФЗ`, `PII`-скрабберы, РФ `API`-шлюзы) уже внутри базовых `8 ч`?',
    'Утверждаем ли двухтрековую практику (`PM-Архитектор` без кода и `PM-Практик` с упряжкой) под разброс подготовки `62,5% / 37,5%`?',
    'Какие темы из Модуля 1–3 стоит облегчить или, наоборот, усилить перед тем как фиксировать финальные ценовые пакеты КП?',
  ],
}
