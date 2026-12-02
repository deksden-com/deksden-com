export interface DemoVenue {
  id: string
  name: string
  format: string
  revenue: number
  plan: number
  orders: number
  reviewScore: number
  reviewsTotal: number
  negativeSharePct: number
  peakNote: string
  hallActions: string[]
  foodCostPct: number
  foodCostNormPct: number
  wastePct: number
  overrunRub: number
  reconciledDiffRub: number
  topReviewThemes: { theme: string; sharePct: number; positive: boolean }[]
  priceSpikes: {
    item: string
    supplier: string
    oldPrice: string
    newPrice: string
    deltaPct: number
    monthlyImpactRub: number
  }[]
}

export const DEMO_VENUES: DemoVenue[] = [
  {
    id: 'sever',
    name: 'Бистро «Север»',
    format: 'Спальный район · 64 места',
    revenue: 2_460_000,
    plan: 2_400_000,
    orders: 1_640,
    reviewScore: 4.7,
    reviewsTotal: 118,
    negativeSharePct: 6,
    peakNote: '13:00–14:30: пиковая нагрузка бизнес-ланча',
    hallActions: [
      'Вынести 2 ходовых супа на предзаготовку до 12:15',
      'Добавить комбо-чек с напитком для роста среднего чека на +7%'
    ],
    foodCostPct: 27.8,
    foodCostNormPct: 28.0,
    wastePct: 1.9,
    overrunRub: -4_920,
    reconciledDiffRub: 0,
    topReviewThemes: [
      { theme: 'Скорость отдачи в обед', sharePct: 78, positive: true },
      { theme: 'Приветливость зала', sharePct: 84, positive: true },
      { theme: 'Нехватка столов в 13:30', sharePct: 22, positive: false }
    ],
    priceSpikes: [
      {
        item: 'Сливки 22%, 1 л',
        supplier: 'ТоргМол',
        oldPrice: '285 ₽',
        newPrice: '318 ₽',
        deltaPct: 11.6,
        monthlyImpactRub: 12_400
      },
      {
        item: 'Филе куриное охл., кг',
        supplier: 'АгроПродукт',
        oldPrice: '340 ₽',
        newPrice: '364 ₽',
        deltaPct: 7.1,
        monthlyImpactRub: 9_800
      }
    ]
  },
  {
    id: 'park',
    name: 'Траттория «Парк»',
    format: 'Семейный формат · 92 места',
    revenue: 3_120_000,
    plan: 3_300_000,
    orders: 1_560,
    reviewScore: 4.3,
    reviewsTotal: 146,
    negativeSharePct: 15,
    peakNote: '19:30–21:00: ожидание горячего цеха до 24 мин',
    hallActions: [
      'Перевести пятничный пик на усечённое спец-меню заготовок',
      'Настроить 2-минутный чек-ин официанта при задержке блюда >15 мин'
    ],
    foodCostPct: 31.4,
    foodCostNormPct: 28.5,
    wastePct: 3.2,
    overrunRub: 90_480,
    reconciledDiffRub: 0,
    topReviewThemes: [
      { theme: 'Вкус пасты и десертов', sharePct: 86, positive: true },
      { theme: 'Долгое ожидание в ПТ/СБ', sharePct: 39, positive: false },
      { theme: 'Шумно в центральном зале', sharePct: 18, positive: false }
    ],
    priceSpikes: [
      {
        item: 'Сыр моцарелла блок, кг',
        supplier: 'СырПром',
        oldPrice: '690 ₽',
        newPrice: '815 ₽',
        deltaPct: 18.1,
        monthlyImpactRub: 46_200
      },
      {
        item: 'Масло оливковое EV, 5 л',
        supplier: 'ИмпортТрейд',
        oldPrice: '4 100 ₽',
        newPrice: '4 780 ₽',
        deltaPct: 16.6,
        monthlyImpactRub: 21_400
      }
    ]
  },
  {
    id: 'centr',
    name: 'Кофейня «Центр»',
    format: 'Высокий трафик · 28 мест',
    revenue: 1_380_000,
    plan: 1_300_000,
    orders: 2_300,
    reviewScore: 4.8,
    reviewsTotal: 94,
    negativeSharePct: 4,
    peakNote: '08:30–09:45: утренняя очередь у бариста-зоны',
    hallActions: [
      'Отделить выдачу фильтр-кофе и выпечки на быструю кассу',
      'Поставить вечернюю уценку витрины после 19:30 для снижения списаний'
    ],
    foodCostPct: 24.1,
    foodCostNormPct: 25.0,
    wastePct: 1.4,
    overrunRub: -12_420,
    reconciledDiffRub: 0,
    topReviewThemes: [
      { theme: 'Стабильный эспрессо', sharePct: 91, positive: true },
      { theme: 'Очередь утром 5–7 мин', sharePct: 14, positive: false },
      { theme: 'Удобная зона с розетками', sharePct: 74, positive: true }
    ],
    priceSpikes: [
      {
        item: 'Зерно арабика бленд, кг',
        supplier: 'РостерПро',
        oldPrice: '1 420 ₽',
        newPrice: '1 640 ₽',
        deltaPct: 15.5,
        monthlyImpactRub: 18_700
      }
    ]
  },
  {
    id: 'naberezhnaya',
    name: 'Гриль «Набережная»',
    format: 'Вечерняя посадка · 110 мест',
    revenue: 2_840_000,
    plan: 3_000_000,
    orders: 1_420,
    reviewScore: 4.2,
    reviewsTotal: 132,
    negativeSharePct: 17,
    peakNote: '18:00–20:00: стоп-лист по 3 позициям гриля',
    hallActions: [
      'Синхронизировать стоп-лист с залом автоматически к 17:00',
      'Перераспределить смены раннеров на веранду в ПТ–ВС'
    ],
    foodCostPct: 32.6,
    foodCostNormPct: 29.0,
    wastePct: 3.6,
    overrunRub: 102_240,
    reconciledDiffRub: 0,
    topReviewThemes: [
      { theme: 'Вид и посадка на веранде', sharePct: 88, positive: true },
      { theme: 'Позиции в стоп-листе вечером', sharePct: 44, positive: false },
      { theme: 'Холодные гарниры', sharePct: 21, positive: false }
    ],
    priceSpikes: [
      {
        item: 'Говядина вырезка с/м, кг',
        supplier: 'МясоТорг',
        oldPrice: '1 580 ₽',
        newPrice: '1 860 ₽',
        deltaPct: 17.7,
        monthlyImpactRub: 58_400
      },
      {
        item: 'Лосось охл., кг',
        supplier: 'ФишЛогистик',
        oldPrice: '1 290 ₽',
        newPrice: '1 470 ₽',
        deltaPct: 14.0,
        monthlyImpactRub: 31_900
      }
    ]
  }
]

export const OFFER_METHODOLOGY = [
  {
    badge: 'Канал 1 · Слух и визуальный показ',
    title: 'Живой вебинар + запись «на память»',
    detail:
      'Начинаем с 10-минутного живого разбора задачи на экране. После встречи остаётся чётко нарезанная видеозапись для повторения в своём темпе.'
  },
  {
    badge: 'Канал 2 · Самостоятельное исследование',
    title: 'Поддерживающий мини-сайт',
    detail:
      'Интерактивная карта окна, глоссарий с фильтром уровня («База / Продвинутый»), 12 копируемых промптов и шаблоны правил без лишней теории.'
  },
  {
    badge: 'Канал 3 · Линейное чтение',
    title: 'Отдельный A4 PDF-справочник (6 стр.)',
    detail:
      'Сверстанная настольная памятка для тех, кто предпочитает читать последовательно с начала до конца или держать шпаргалку перед глазами.'
  },
  {
    badge: 'Канал 4 · Закрепление руками',
    title: 'Мини-практикум (15–20 мин) + Telegram-чат',
    detail:
      'В конце лекции — короткое домашнее задание на 2 уровня (общий и аналитический). Разбор вопросов и первых скриптов идёт в закрытом чате.'
  }
]

export const OFFER_STAGES = [
  {
    stage: 'Этап 1 · Вебинар (95 мин)',
    audience: 'Вся команда + блок «Под капотом» для офиса и аналитиков',
    contents:
      '10-мин живое демо → 7 базовых опор (ChatGPT Work vs Codex, режимы Ask/Plan/Agent, Dictate vs Voice, Sandbox + обезличивание, модели + Fast ×2, гибрид, AGENTS.md) → углублённый разбор лимитов, Skills/MCP/Plugins и Tasks → мини-практикум.',
    deliverable: 'Запись + закрытый мини-сайт + A4 PDF + чат поддержки'
  },
  {
    stage: 'Этап 2 · Живой воркшоп (90–120 мин)',
    audience: 'Операционный блок, управляющие, финансы, закупки, руководство',
    contents:
      'Разбор обезличенных выгрузок заказчика через гибридный пайплайн (LLM проектирует код → Python считает 100% строк со сверкой 0.00 ₽ → ИИ проверяет аномалии и собирает два управленческих дашборда).',
    deliverable: '2 готовых дашборда (Зал + Кухня) + презентация руководству + Memory Bank Lite'
  }
]
