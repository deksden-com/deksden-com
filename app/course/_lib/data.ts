export type ConceptLevel = 'base' | 'advanced'

export interface ProgramMatrixRow {
  module: string
  format: string
  practice: string
  tools: string
  outcome: string
}

export interface PracticumTrack {
  id: 'base' | 'advanced'
  badge: string
  title: string
  duration: string
  steps: string[]
  deliverable: string
}

export interface WorkVsCodexRow {
  criterion: string
  chatgptWork: string
  codexApp: string
}

export interface InstallPlatform {
  id: 'macos' | 'windows'
  label: string
  steps: string[]
  checkpoint: string
}

export interface InterfaceZone {
  id: 'left' | 'center' | 'right'
  shortTitle: string
  title: string
  controls: { name: string; detail: string }[]
}

export interface ModeRuleRow {
  mode: 'Ask' | 'Plan' | 'Agent'
  role: string
  action: string
  whenToPick: string
}

export interface ConceptItem {
  id: string
  level: ConceptLevel
  category: string
  title: string
  shortRule: string
  whenToUse: string
  avoidMistake: string
}

export interface ModelRow {
  family: string
  tier: string
  whenToPick: string
}

export interface BrowserModeItem {
  id: string
  title: string
  badge: string
  rule: string
}

export interface PlaybookItem {
  id: string
  badge: string
  title: string
  image: string
  alt: string
  steps: string[]
}

export interface TemplateSnippet {
  id: string
  filename: string
  title: string
  content: string
}

export interface PromptItem {
  id: string
  category: string
  mode: 'Ask' | 'Plan' | 'Agent'
  title: string
  promptText: string
}

export interface SkillScopeRow {
  id: string
  source: string
  command: string
  location: string
  whenToUse: string
}

export interface SkillAgentPrompt {
  id: string
  badge: string
  title: string
  promptText: string
}

export interface SlidesApproachRow {
  id: string
  approach: string
  howItWorks: string
  whenToUse: string
}

export const PROGRAM_MATRIX: ProgramMatrixRow[] = [
  {
    module: '01 · Старт',
    format: 'Лекция 1 (60 мин)',
    practice: 'Надиктовать задачу в папке и получить разбор файла за 10 минут',
    tools: 'Dictate, Ask / Plan / Agent, Sandbox, Approve for me',
    outcome: 'Рабочая среда на ПК и первый результат без галлюцинаций'
  },
  {
    module: '02 · Система',
    format: 'Лекция 2 (35 мин)',
    practice: 'Вынести правила в AGENTS.md, поставить скилл (humanizer) и свести таблицу скриптом',
    tools: '/compact, Memory Bank Lite, Skills (Codex + skills.sh), MCP, Plugins, Tasks',
    outcome: 'Память проекта, готовые навыки и расчёты без ошибок'
  },
  {
    module: '03 · Практика',
    format: 'Воркшоп (90–120 мин)',
    practice: 'Перенести 2–3 реальных процесса в готовые сценарии',
    tools: 'Гибридный пайплайн (LLM → Script → LLM), личный Skill',
    outcome: 'Готовые отчёты, шаблон папки и навык для команды'
  }
]

export const PRACTICUM_TRACKS: PracticumTrack[] = [
  {
    id: 'base',
    badge: 'Базовый трек · для всех',
    title: 'Первый управляемый разбор в папке',
    duration: '15 мин после лекции',
    steps: [
      'Создать чистую папку с подпапками input/ и output/.',
      'Положить 1 обезличенный документ (.txt/.md/.docx) в input/.',
      'Включить режим Plan: запросить план структуры сводки и рисков.',
      'Переключить на Agent и сохранить итог в output/summary.md (подтверждая Approve for me).'
    ],
    deliverable: 'Скрин или вопрос с разбором результата в Telegram-чат поддержки.'
  },
  {
    id: 'advanced',
    badge: 'Продвинутый трек · таблицы и аналитика',
    title: 'Гибридная сверка без ручного счёта нейросетью',
    duration: '20 мин после лекции',
    steps: [
      'Положить 2 рабочие таблицы (или выгрузки CSV/XLSX) в input/.',
      'Добавить в корень файл AGENTS.md с правилом «считать только скриптом».',
      'В режиме Agent сгенерировать Python-скрипт в scripts/ и получить output/report.xlsx.',
      'Сверить контрольную сумму с исходником: расхождение 0.00.'
    ],
    deliverable: 'Скрипт + таблица в output/ и список найденных расхождений.'
  }
]

export const WORK_VS_CODEX: WorkVsCodexRow[] = [
  {
    criterion: 'Где живёт контекст',
    chatgptWork: 'Только в файлах внутри окна чата',
    codexApp: 'Прямо в папке проекта (input / scripts / output)'
  },
  {
    criterion: 'Работа с кодом и расчётами',
    chatgptWork: 'Ограниченный песочный интерпретатор',
    codexApp: 'Локальные скрипты, Diff изменений, встроенный терминал'
  },
  {
    criterion: 'Постоянная память правил',
    chatgptWork: 'Настройки профиля / память чата',
    codexApp: 'Файл AGENTS.md + папка memory-bank/ рядом с файлами'
  },
  {
    criterion: 'Оптимальный сценарий',
    chatgptWork: 'Письма, идеи в дороге, ChatGPT Voice',
    codexApp: 'Таблицы, регламенты, пакетная обработка и отчёты'
  }
]

export const INSTALL_PLATFORMS: InstallPlatform[] = [
  {
    id: 'macos',
    label: 'macOS',
    steps: [
      'Скачать официальный клиент ChatGPT / Codex App и войти в аккаунт.',
      'Создать отдельную папку практики: ~/Documents/ai-workspace (внутри input/, scripts/, output/).',
      'Открыть папку в приложении и убедиться, что песочница (Sandbox) активна.',
      'Проверить доступ к микрофону для быстрого ввода Dictate.'
    ],
    checkpoint: 'Не открывайте корневую папку пользователя целиком — работайте только в выделенной папке проекта.'
  },
  {
    id: 'windows',
    label: 'Windows 10/11',
    steps: [
      'Установить официальный десктопный клиент для Windows (x64 / ARM64) и войти в аккаунт.',
      'Создать папку без кириллицы/пробелов в пути, например C:\\AI-Workspace.',
      'Оставить включённым режим Confirm / Approve for me для записи и команд.',
      'Попросить агента в первом диалоге проверить наличие Python для работы с таблицами.'
    ],
    checkpoint: 'Исходники держите строго в input/, а результаты — в output/, чтобы не испортить оригиналы.'
  }
]

export const INTERFACE_ZONES: InterfaceZone[] = [
  {
    id: 'left',
    shortTitle: 'Левая панель',
    title: 'Проекты, треды и Tasks',
    controls: [
      { name: 'Проекты', detail: 'Папка с файлами + авточтение её файла правил AGENTS.md.' },
      { name: 'Pin / Archive', detail: 'Закрепляйте эталонные треды; завершённые убирайте в Archive.' },
      { name: 'Tasks (cron)', detail: 'Повторяемые запуски проверок и сводок по расписанию.' }
    ]
  },
  {
    id: 'center',
    shortTitle: 'Центральный холст',
    title: 'Режимы, модель и голос',
    controls: [
      { name: 'Ask / Plan / Agent', detail: 'Ответ без правок → пошаговый чертёж → изменение файлов.' },
      { name: 'Модель и Fast ×2', detail: 'Ускорение кратно увеличивает расход лимита — включайте точечно.' },
      { name: 'Dictate vs Voice', detail: 'Dictate пишет текст в строку; Voice — живой диалог голосом.' },
      { name: 'Approve for me', detail: 'Ручное подтверждение сети, удаления или выхода из песочницы.' }
    ]
  },
  {
    id: 'right',
    shortTitle: 'Правая панель',
    title: 'Файлы, Diff и терминал',
    controls: [
      { name: 'Дерево файлов', detail: 'Быстрый контроль входных документов и итогов в output/.' },
      { name: 'Diff и Preview', detail: 'Построчный показ добавленных и удалённых фрагментов.' },
      { name: 'Терминал и логи', detail: 'Прозрачная трасса команд и проверочных скриптов.' }
    ]
  }
]

export const MODE_RULES: ModeRuleRow[] = [
  {
    mode: 'Ask',
    role: 'Консультант',
    action: 'Читает и отвечает без изменения файлов',
    whenToPick: 'Вопросы по документу, черновик письма, быстрая проверка идеи'
  },
  {
    mode: 'Plan',
    role: 'Архитектор',
    action: 'Изучает папку и предлагает план шагов до правок',
    whenToPick: 'Любая многофайловая задача, сверка или сомнения в сценарии'
  },
  {
    mode: 'Agent',
    role: 'Исполнитель',
    action: 'Пишет файлы, запускает скрипты, сохраняет итог',
    whenToPick: 'План согласован, и нужно получить готовый файл в output/'
  }
]

export const CONCEPTS: ConceptItem[] = [
  {
    id: 'sandbox',
    level: 'base',
    category: 'Безопасность',
    title: 'Песочница (Sandbox) и Approve for me',
    shortRule: 'Агент ограничен выбранной папкой; опасные действия ждут вашего клика.',
    whenToUse: 'Всегда держите включённым на старте работы с файлами и сетью.',
    avoidMistake: 'Не отключайте подтверждения глобально, пока сценарий не проверен на копиях.'
  },
  {
    id: 'modes',
    level: 'base',
    category: 'Управление',
    title: 'Три режима: Ask, Plan, Agent',
    shortRule: 'Спросить без правок → согласовать план → выполнить в папке.',
    whenToUse: 'Сложные задачи всегда запускайте с Plan, затем переключайте на Agent.',
    avoidMistake: 'Не пускайте сразу Agent с размытой просьбой «сделай красиво».'
  },
  {
    id: 'context-window',
    level: 'base',
    category: 'Память',
    title: 'Контекстное окно и /compact',
    shortRule: 'Длинный диалог засоряет внимание модели; /compact сжимает историю в выжимку.',
    whenToUse: 'После 15+ шагов или при переходе ко второму этапу большой задачи.',
    avoidMistake: 'Не смешивайте несколько разных задач в одном бесконечном треде.'
  },
  {
    id: 'markdown',
    level: 'base',
    category: 'Форматы',
    title: 'Markdown (.md)',
    shortRule: 'Простой текстовый формат (# заголовки, - списки, таблицы), который ИИ читает точнее всего.',
    whenToUse: 'Правила, инструкции, база знаний, структура будущих отчётов.',
    avoidMistake: 'Не храните правила работы в сканах или тяжёлых картинках.'
  },
  {
    id: 'hybrid-pipeline',
    level: 'base',
    category: 'Архитектура',
    title: 'Гибридный пайплайн (LLM → Script → LLM)',
    shortRule: 'Смысл понимает ИИ, цифры на 100% точно считает скрипт, итог оформляет ИИ.',
    whenToUse: 'Сверка таблиц, агрегация тысяч строк CSV/XLSX, пакетная чистка.',
    avoidMistake: 'Не просите нейросеть складывать десятки столбцов цифр «в уме».'
  },
  {
    id: 'voice-vs-dictate',
    level: 'base',
    category: 'Ввод',
    title: 'Dictate vs ChatGPT Voice',
    shortRule: 'Dictate диктует промпт в текст для правки; Voice — живой голосовой разговор.',
    whenToUse: 'Dictate — для чётких ТЗ на ПК; Voice — для обдумывания идей в дороге.',
    avoidMistake: 'Не диктуйте в Voice точные пути к файлам и сложные формулы.'
  },
  {
    id: 'pin-archive',
    level: 'base',
    category: 'Организация',
    title: 'Pin и Archive',
    shortRule: 'Эталоны закрепляйте наверху (Pin), закрытые треды сразу убирайте в Archive.',
    whenToUse: 'Сразу после завершения задачи на уровне рабочего дня.',
    avoidMistake: 'Не копите десятки безымянных диалогов в активном списке.'
  },
  {
    id: 'agents-md',
    level: 'advanced',
    category: 'Память проекта',
    title: 'AGENTS.md',
    shortRule: 'Короткий файл в корне проекта: агент читает его автоматически при новом треде.',
    whenToUse: 'Для любой папки, к которой возвращаетесь дольше одного дня.',
    avoidMistake: 'Не раздувайте файл сверх меры — держите только стабильные правила.'
  },
  {
    id: 'memory-bank-lite',
    level: 'advanced',
    category: 'Память проекта',
    title: 'Memory Bank Lite',
    shortRule: 'Три .md-файла (projectbrief, activeContext, progress) сохраняют ход работы между тредами.',
    whenToUse: 'В многодневных проектах и при передаче контекста коллегам.',
    avoidMistake: 'Не забывайте обновлять activeContext.md в конце рабочего блока.'
  },
  {
    id: 'skills-mcp-plugins',
    level: 'advanced',
    category: 'Расширения',
    title: 'Skills, MCP и 4-компонентные Plugins',
    shortRule: 'Skill — инструкция (SKILL.md) из каталога Codex или skills.sh; MCP — коннектор к сервису; Plugin = Skills + Agents + MCP + Hooks.',
    whenToUse: 'Когда сценарий повторяется еженедельно (например, чистка текста через humanizer или работа с Excel/PDF) либо нужны внешние связи.',
    avoidMistake: 'Не подключайте случайные скиллы со skills.sh без беглой проверки SKILL.md и не ставьте десятки лишних плагинов.'
  },
  {
    id: 'models-speed',
    level: 'advanced',
    category: 'Модели',
    title: 'Выбор моделей (Astra/Sol/Terra/Luna, Claude, Gemini) + Fast ×2',
    shortRule: 'Sol/Astra покрывают 80% рутины; Terra/Luna — для сложного аудита; Fast ×2 жжёт лимит вдвое быстрее.',
    whenToUse: 'Подбирайте модель под цену ошибки на текущем шаге.',
    avoidMistake: 'Не держите ускорение включённым постоянно на рутинных шагах.'
  },
  {
    id: 'browser-tools',
    level: 'advanced',
    category: 'Инструменты',
    title: '4 режима браузера',
    shortRule: 'Веб-поиск → чтение URL → интерактивный JS-браузер → закрытый кабинет с ручным логином.',
    whenToUse: 'Сбор актуальных цен, норм или работа в сайтах без API.',
    avoidMistake: 'Не передавайте пароли и платежи модели без ручного Approve.'
  },
  {
    id: 'tasks-cron',
    level: 'advanced',
    category: 'Автоматизация',
    title: 'Tasks (cron) и слеш-команды',
    shortRule: 'Регулярный автозапуск проверенных сценариев по расписанию и быстрые команды /plan, /compact, /goal.',
    whenToUse: 'Утренние дайджесты и контроль изменений в рабочей папке.',
    avoidMistake: 'Не ставьте на расписание сценарий, который ни разу не прошёл вручную.'
  }
]

export const MODEL_MATRIX: ModelRow[] = [
  {
    family: 'Astra / Sol',
    tier: 'Базовый универсал',
    whenToPick: '80% ежедневных задач: разбор файлов, таблицы, написание скриптов'
  },
  {
    family: 'Terra / Luna',
    tier: 'Глубокий аудит',
    whenToPick: 'Сложные регламенты, поиск противоречий, архитектура'
  },
  {
    family: 'Instant + Fast ×2 / Ultrafast',
    tier: 'Высокая скорость',
    whenToPick: 'Быстрые вопросы в Ask и мелкие текстовые правки'
  },
  {
    family: 'Claude / Gemini (внешние)',
    tier: 'Альтернативный взгляд',
    whenToPick: 'Второе мнение по плану (Claude) или огромный пакет файлов (Gemini)'
  }
]

export const WORKFLOW_PLAYBOOKS: PlaybookItem[] = [
  {
    id: 'hybrid',
    badge: 'Рецепт 01 · Таблицы',
    title: 'Гибридный расчёт (LLM → Script → LLM)',
    image: 'hybrid-pipeline.jpg',
    alt: 'Гибридный пайплайн обработки данных',
    steps: [
      'Шаг 1 (Plan): агент изучает колонки в input/ и согласует формулы.',
      'Шаг 2 (Agent): пишет Python-скрипт в scripts/ и считает 100% строк без галлюцинаций.',
      'Шаг 3 (Review): сверяет контрольную сумму и сохраняет сводку в output/.'
    ]
  },
  {
    id: 'memory',
    badge: 'Рецепт 02 · Контекст',
    title: 'Память: /compact + AGENTS.md + Memory Bank Lite',
    image: 'context-memory.jpg',
    alt: 'Контекстное окно и картотека памяти',
    steps: [
      'Внутри длинного диалога нажимайте /compact, чтобы сбросить балласт шагов.',
      'Постоянные запреты и структуру папок держите в AGENTS.md в корне.',
      'Статус работы между сессиями фиксируйте в memory-bank/ (3 коротких файла).'
    ]
  },
  {
    id: 'sandbox',
    badge: 'Рецепт 03 · Безопасность',
    title: 'Песочница, Approve for me и сеть',
    image: 'sandbox-guardian.jpg',
    alt: 'Песочница и шлюз подтверждения',
    steps: [
      'Внутри выделенной папки агент свободно читает input/ и пишет в output/.',
      'Выход в сеть, удаление или работа в ЛК идут только через ваш Approve.',
      'Для динамических сайтов включайте интерактивный браузер с ручным логином.'
    ]
  }
]

export const BROWSER_MODES: BrowserModeItem[] = [
  { id: 'search', title: '1. Поисковый запрос', badge: 'Чтение', rule: 'Свежие факты, стандарты, ссылки с источниками.' },
  { id: 'read-url', title: '2. Чтение URL', badge: 'Чтение', rule: 'Точный разбор открытой статьи, тарифа или справки.' },
  { id: 'interactive', title: '3. Интерактивный браузер', badge: 'Approve', rule: 'JS-сайты, таблицы с фильтрами, скриншоты.' },
  { id: 'authenticated', title: '4. Закрытый кабинет', badge: 'Логин вручную', rule: 'Пароль вводите сами; отправку форм подтверждаете вручную.' }
]

export const TEMPLATE_SNIPPETS: TemplateSnippet[] = [
  {
    id: 'agents-template',
    filename: 'AGENTS.md',
    title: 'Базовые правила папки',
    content: `# Правила проекта
- Отвечай кратко по-русски. Не выдумывай цифры.
- input/ — только чтение; scripts/ — расчёты; output/ — итог.
- Массовые таблицы считай скриптом и проверяй суммы.`
  },
  {
    id: 'memory-brief',
    filename: 'memory-bank/projectbrief.md',
    title: '1. Паспорт задачи',
    content: `# Паспорт проекта
- Цель: автоматизировать еженедельный сводный отчёт из input/.
- Критерий: суммы сходятся 1-в-1 с исходником.`
  },
  {
    id: 'memory-active',
    filename: 'memory-bank/activeContext.md',
    title: '2. Текущий фокус',
    content: `# Текущий фокус
- Готово: структура колонок и scripts/build_report.py.
- Следующий шаг: проверка дублей и выгрузка топ-5 отклонений.`
  },
  {
    id: 'memory-progress',
    filename: 'memory-bank/progress.md',
    title: '3. Прогресс',
    content: `# Журнал
- [x] Каркас папок input/ scripts/ output/
- [ ] Обработка нестандартных дат в старых выгрузках`
  }
]

export const SLASH_COMMANDS = [
  { cmd: '/plan', purpose: 'Согласовать план шагов до правок' },
  { cmd: '/compact', purpose: 'Сжать длинный тред в выжимку' },
  { cmd: '/goal', purpose: 'Автономная доводка до критерия готовности' },
  { cmd: '/schedule', purpose: 'Повторяемая проверка по расписанию (Tasks)' },
  { cmd: '/teamwork', purpose: 'Параллельная работа нескольких ролей-агентов' }
]

export const PROMPT_ITEMS: PromptItem[] = [
  {
    id: 'p1',
    category: 'Документы и регламенты',
    mode: 'Ask',
    title: 'Экспресс-аудит документа',
    promptText: `Прочитай input/document.md как операционный директор и юрист.
Выдай без пересказа:
1. Суть в 5 коротких буллитах.
2. Таблицу рисков (Раздел | Риск | Что уточнить).
3. 5 вопросов перед утверждением.`
  },
  {
    id: 'p2',
    category: 'Документы и регламенты',
    mode: 'Agent',
    title: 'Единый регламент из заметок',
    promptText: `Изучи файлы в input/notes/ и собери единый output/reglament.md:
- убери дубли, опираясь на самые свежие файлы;
- противоречия вынеси в верхний блок «Требует решения»;
- добавь чеклист на 1 страницу.`
  },
  {
    id: 'p3',
    category: 'Документы и регламенты',
    mode: 'Plan',
    title: 'Таблица отличий двух версий',
    promptText: `Сравни v1 и v2 в папке input/. Сначала покажи план анализа.
После подтверждения сохрани в output/diff-summary.md:
1) Смысловые изменения (Было | Стало | Влияние).
2) Сдвиги чисел и сроков.`
  },
  {
    id: 'p4',
    category: 'Таблицы и аналитика',
    mode: 'Agent',
    title: 'Гибридная сверка двух таблиц',
    promptText: `В input/ лежат plan.xlsx и fact.xlsx. НЕ считай суммы вручную.
1. Напиши scripts/reconcile.py для очистки ключей и точной сверки.
2. Сохрани итог в output/reconciliation.xlsx (отдельный лист «Расхождения»).
3. Запусти скрипт, проверь контрольные суммы и выведи топ-5 причин.`
  },
  {
    id: 'p5',
    category: 'Таблицы и аналитика',
    mode: 'Agent',
    title: 'Единый дайджест из выгрузок',
    promptText: `Объедини все файлы в input/weekly/ через scripts/merge_weekly.py -> output/weekly-summary.csv.
Затем запиши output/executive-brief.md: 3 главных роста, 3 просадки, 3 аномалии.`
  },
  {
    id: 'p6',
    category: 'Таблицы и аналитика',
    mode: 'Plan',
    title: 'Очистка справочника перед импортом',
    promptText: `Проверь input/catalog.csv без изменения исходника и составь план очистки:
- дубли по названию и коду;
- пустые поля и битые форматы дат/чисел.
После согласования сохрани чистую копию в output/catalog-clean.csv.`
  },
  {
    id: 'p7',
    category: 'Коммуникация и письма',
    mode: 'Ask',
    title: 'Протокол встречи из расшифровки',
    promptText: `Преврати input/transcript.txt в протокол:
1. Принятые решения.
2. Открытые вопросы.
3. Задачи (Задача | Ответственный | Срок). Неизвестное помечай [уточнить].`
  },
  {
    id: 'p8',
    category: 'Коммуникация и письма',
    mode: 'Ask',
    title: 'Два варианта делового ответа',
    promptText: `Подготовь 2 коротких ответа (до 150 слов каждый) на input/message.txt:
- Вариант А: дипломатичный, с компромиссом.
- Вариант Б: жёсткий, с опорой на факты и сроки.`
  },
  {
    id: 'p9',
    category: 'Коммуникация и письма',
    mode: 'Agent',
    title: 'База FAQ из материалов',
    promptText: `На базе input/knowledge/ создай output/faq.md:
сгруппируй частые вопросы по 4 темам, дай прямые ответы (2–4 строки) и выдели критерии эскалации человеку.`
  },
  {
    id: 'p10',
    category: 'Операции и планирование',
    mode: 'Agent',
    title: 'Каркас папки + Memory Bank Lite',
    promptText: `Создай в корне input/, scripts/, output/, memory-bank/, файл правил AGENTS.md (только гибридные расчёты, input/ не менять) и 3 файла памяти (projectbrief, activeContext, progress) под задачу: [3–4 предложения].`
  },
  {
    id: 'p11',
    category: 'Операции и планирование',
    mode: 'Plan',
    title: 'Декомпозиция крупной задачи',
    promptText: `Задача: [описание]. В режиме Plan разбей её на 4 шага так, чтобы уже через 15 минут после 1-го шага был проверяемый файл-результат. Укажи вход, выход и критерий проверки.`
  },
  {
    id: 'p12',
    category: 'Операции и планирование',
    mode: 'Ask',
    title: 'Упаковка диалога в личный Skill',
    promptText: `Выдели повторяемый алгоритм из нашего текущего диалога и оформи его как готовый файл SKILL.md: триггер запуска, шаги Ask/Plan/Agent, запреты и шаблон вывода.`
  },
  {
    id: 'p13',
    category: 'Операции и планирование',
    mode: 'Agent',
    title: 'Настроить npx / Node.js через агента',
    promptText: `Проверь, установлены ли Node.js и npx в моей системе (Windows / macOS).
1. Если npx уже работает — покажи версию и ничего лишнего не ставь.
2. Если npx нет — установи актуальный Node.js LTS для моей ОС (или подскажи шаг с ручным Approve) и проверь npx --version.
3. Если на рабочем ПК нет прав администратора — сразу останови установку и скажи: будем скачивать папку со SKILL.md напрямую без npx.`
  },
  {
    id: 'p14',
    category: 'Операции и планирование',
    mode: 'Agent',
    title: 'Поставить скилл со skills.sh (напр. humanizer)',
    promptText: `Установи мне скилл для агента по строке с сайта skills.sh: [вставь скопированную строку вида: npx skills add <owner/repo> --skill <имя>].
1. Добавь флаги --agent codex и -y; режим установки: [глобально на все проекты (-g -> ~/.codex/skills/ или %USERPROFILE%\\.codex\\skills\\ на Windows) / только в эту папку (.agents/skills/)].
2. После установки покажи полный путь к папке со SKILL.md.
3. Кратко проверь SKILL.md и вложенные скрипты: какие команды запускаются и безопасно ли его использовать.
4. Покажи короткий пример работы скилла на тестовом абзаце.`
  },
  {
    id: 'p15',
    category: 'Операции и планирование',
    mode: 'Agent',
    title: 'Поставить окружение для slides и skills (+ заявка в IT)',
    promptText: `Проверь на этом компьютере (Windows / macOS) и при наличии прав установи окружение для работы со скиллом презентаций (slides) и каталогом skills.sh:
1. Node.js LTS (node и npx) + пакет pptxgenjs (локальная сборка редактируемых .pptx).
2. Python 3 (вспомогательные скрипты и проверка разметки).
3. LibreOffice headless / soffice (рендер слайдов в PNG для визуальной проверки вёрстки).
После установки проверь версии: node -v, npx -v, python --version (на macOS python3 --version), soffice --version (на Windows также проверь "C:\\Program Files\\LibreOffice\\program\\soffice.exe" --version, если папка не в PATH).
Если установка или npm-реестр упирается в политику безопасности, прокси или нехватку прав администратора — не пытайся обходить ограничения. Сформируй готовую заявку в IT-отдел (в чат и в output/it-request.txt) с 3 пунктами:
— какой именно софт нужен и зачем (локальная сборка редактируемых .pptx из таблиц компании и проверка макета без отправки данных во внешние сервисы);
— официальные ссылки (nodejs.org, python.org, libreoffice.org), команды установки (Windows: winget install OpenJS.NodeJS.LTS, Python.Python.3.12, TheDocumentFoundation.LibreOffice + доступ к npm install pptxgenjs; macOS: brew install node python && brew install --cask libreoffice) и добавление C:\\Program Files\\LibreOffice\\program в PATH на Windows;
— команды проверки после установки (node -v, npx -v, python --version / python3 --version, soffice --version).`
  },
  {
    id: 'p16',
    category: 'Документы и регламенты',
    mode: 'Plan',
    title: 'Собрать презентацию .pptx через slides + humanizer',
    promptText: `По материалам из input/ подготовь презентацию для руководства через скилл slides из каталога Codex (если slides или humanizer ещё не подключены — поставь их из каталога Codex / skills.sh):
1. В режиме Plan предложи структуру (8–9 слайдов) с заголовками-выводами (факт + цифра, без общих фраз «Анализ данных») и дождись согласования.
2. После подтверждения прогони все тексты слайдов через скилл humanizer, чтобы убрать нейроштампы и воду.
3. Собери редактируемый файл output/presentation.pptx (через PptxGenJS / slides). Если в .agents/skills/company-slides/ лежат корпоративные цвета, шрифты и логотип — примени их. Все графики и таблицы делай нативными средствами PowerPoint по числам, проверенным скриптом (без картинок-графиков).
4. Если доступен LibreOffice — отрендери слайды в PNG и исправь наложения/переносы; если LibreOffice ещё не поставлен IT — выдай готовый .pptx для просмотра в PowerPoint.`
  }
]

export const SKILL_INSTALL_SCOPES: SkillScopeRow[] = [
  {
    id: 'codex-builtin',
    source: 'Встроенный каталог Codex',
    command: 'Раздел Skills / $skill-installer в интерфейсе Codex',
    location: '~/.codex/skills/ (Windows: %USERPROFILE%\\.codex\\skills\\)',
    whenToUse:
      'Офисная база (.docx, .xlsx, .pdf, презентации): проверенные навыки без сторонних репозиториев.'
  },
  {
    id: 'skills-sh-project',
    source: 'skills.sh · В один проект (без -g)',
    command: 'npx skills add <owner/repo> --skill <имя> --agent codex',
    location: '.agents/skills/ (или .codex/skills/) внутри папки проекта',
    whenToUse:
      'Узкие правила конкретной папки или команды (отчёты iiko/1С): передаётся коллегам вместе с папкой.'
  },
  {
    id: 'skills-sh-global',
    source: 'skills.sh · На всю машину (-g)',
    command: 'npx skills add <owner/repo> --skill <имя> --agent codex -g',
    location: '~/.agents/skills/ или ~/.codex/skills/ (Win: %USERPROFILE%\\.codex\\skills\\)',
    whenToUse:
      'Универсальные личные привычки (например, humanizer для чистки нейроштампов в любом проекте).'
  }
]

export const SKILL_AGENT_PROMPTS: SkillAgentPrompt[] = [
  {
    id: 'skill-setup-npx',
    badge: 'Шаг 1 · Подготовка',
    title: 'Подключить npx / Node.js через агента',
    promptText: `Проверь, работают ли на этом компьютере Node.js и npx.
Если их нет — помоги поставить Node.js LTS под мою ОС (Windows / macOS) и проверь npx --version.
Если система закроет установку без прав администратора, скажи сразу: поставим нужный скилл вручную как обычную папку с файлом SKILL.md без npx.`
  },
  {
    id: 'skill-install-sh',
    badge: 'Шаг 2 · Установка со skills.sh',
    title: 'Поставить скилл (напр. humanizer) и проверить его',
    promptText: `Поставь мне скилл по строке со skills.sh:
[вставь скопированную строку: npx skills add <owner/repo> --skill <имя>]
Добавь флаги --agent codex -y; куда ставить: [глобально (-g) на все проекты / только в текущую папку].
Покажи путь на диске, проверь SKILL.md и скрипты на лишние команды и сразу протестируй скилл на этом черновом абзаце: [текст].`
  }
]

export const SLIDES_APPROACH_ROWS: SlidesApproachRow[] = [
  {
    id: 'chatgpt-space-slides',
    approach: 'ChatGPT Space / Slides (облако)',
    howItWorks:
      'Встроенный редактор презентаций и галерея шаблонов в интерфейсе Space с правками мышкой и экспортом в .pptx / PDF.',
    whenToUse:
      'Включён на тарифах Pro / Business / Enterprise и постепенно открывается на Plus. Удобен для быстрых питчей без локальных скриптов.'
  },
  {
    id: 'codex-slides-pipeline',
    approach: 'Codex + скилл slides + humanizer',
    howItWorks:
      'Plan (тезисы-выводы) → чистка текста через humanizer → сборка нативного .pptx (PptxGenJS) → рендер PNG через LibreOffice для визуальной проверки.',
    whenToUse:
      'Универсальный путь для любых отчётов из таблиц и сводных JSON-метрик (напр. metrics.json): нативные графики и точные числа без галлюцинаций.'
  },
  {
    id: 'company-slides-wrapper',
    approach: 'Корпоративная надстройка (на воркшопе)',
    howItWorks:
      'Отдельный проектный скилл .agents/skills/company-slides/ поверх базового slides: логотип, HEX-цвета бренда, шрифты и правила заголовков.',
    whenToUse:
      'Настраиваем на воркшопе под стиль компании, не ломая базовый скилл: дальше команда собирает регулярные презентации в одном дизайне.'
  }
]

export const SLIDES_AGENT_PROMPTS: SkillAgentPrompt[] = [
  {
    id: 'slides-env-setup-it',
    badge: 'Шаг 1 · Окружение или заявка в IT',
    title: 'Установить всё для slides и skills (+ текст заявки в IT)',
    promptText: `Проверь и установи всё необходимое для работы со скиллом презентаций (slides) и каталогом skills.sh:
1. Node.js LTS (node и npx) + pptxgenjs, Python 3, LibreOffice (soffice для рендера PNG и визуальной проверки слайдов). Проверь версии (node -v, npx -v, python --version / python3 --version, soffice --version или путь LibreOffice на Windows).
2. Если установка или npm-реестр блокируется политикой безопасности либо нет прав администратора — не обходи ограничения. Подготовь заявку в IT-отдел (в чат и output/it-request.txt): какой софт нужен и зачем, ссылки (nodejs.org, python.org, libreoffice.org), команды (winget / brew + доступ к npm install pptxgenjs + PATH для LibreOffice на Windows) и команды проверки после установки.`
  },
  {
    id: 'slides-build-deck',
    badge: 'Шаг 2 · Пайплайн презентации',
    title: 'Собрать .pptx через slides + humanizer (+ стиль компании)',
    promptText: `По материалам из input/ собери презентацию через скилл slides из каталога Codex (если slides или humanizer ещё не подключены — поставь их из каталога / skills.sh):
1. В Plan покажи структуру слайдов с заголовками-выводами (факт + цифра) и дождись подтверждения.
2. Почисти тексты через humanizer, убери нейроштампы.
3. Собери редактируемый output/presentation.pptx (подхвати цвета и логотип из .agents/skills/company-slides/, если он есть; графики строй нативно по проверенным числам).
4. Отрендери слайды через LibreOffice для проверки вёрстки (или сразу выдай .pptx для просмотра в PowerPoint, если LibreOffice ещё не поставлен).`
  }
]
