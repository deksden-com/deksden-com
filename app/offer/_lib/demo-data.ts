export type WorkSlot = 'lunch' | 'prime'
export type Quadrant = 'star' | 'plowhorse' | 'puzzle' | 'dog'

export interface DemoVenue {
  id: string
  name: string
  format: string
  prevRevenue: number
  revenue: number
  plan: number
  orders: number
  avgItemsPerCheck: number
  reviewScore: number
  reviewsTotal: number
  peakNote: string
  revenueWaterfall: {
    trafficDeltaRub: number
    depthDeltaRub: number
    priceDeltaRub: number
    discountDeltaRub: number
    notes: {
      traffic: string
      depth: string
      price: string
      discount: string
    }
  }
  foodCostPct: number
  prevFoodCostPct: number
  foodCostNormPct: number
  wastePct: number
  overrunRub: number
  reconciledDiffRub: number
  foodCostWaterfall: {
    inflationRub: number
    productMixRub: number
    wasteRub: number
    inventoryGapRub: number
    notes: {
      inflation: string
      productMix: string
      waste: string
      inventoryGap: string
    }
  }
  hallActions: string[]
}

export interface StaffScoreRow {
  id: string
  code: string
  venueId: string
  venueName: string
  slot: WorkSlot
  checks: number
  avgCheck: number
  drinksPct: number
  dessertsPct: number
  slotMedianDrinksPct: number
  slotMedianDessertsPct: number
  missedRevenueRub: number
  coachingInsight: string
  recommendedFocus: string
}

export interface HeatmapSlotCell {
  day: string
  slot: 'Утро' | 'Обед' | '15–18' | 'Вечер'
  venueId: string
  loadPct: number
  avgChecks: number
  avgTableTurnMin: number
  tag: 'dead' | 'normal' | 'peak'
  insight: string
}

export interface BasketPair {
  id: string
  venueIds: string[]
  itemA: string
  itemB: string
  lift: number
  attachPct: number
  marginPerPairRub: number
  action: string
}

export interface AnchorStopImpact {
  dish: string
  venueName: string
  stopHoursPerMonth: number
  checkDropRub: number
  monthlyLossRub: number
  mitigation: string
}

export interface MenuEngineeringDish {
  id: string
  name: string
  category: string
  venueIds: string[]
  quadrant: Quadrant
  monthlyUnits: number
  priceRub: number
  costRub: number
  marginRub: number
  foodCostPct: number
  recommendation: string
}

export interface SupplierArbitrageRow {
  id: string
  sku: string
  bestVenue: string
  bestSupplier: string
  bestPriceRub: number
  overpayVenue: string
  overpayVenueId: string
  overpaySupplier: string
  overpayPriceRub: number
  spreadPct: number
  monthlyOverpayRub: number
  rootCause: string
}

export interface InventorySwingRow {
  id: string
  sku: string
  venueId: string
  venueName: string
  prevMonthDiffKg: number
  currMonthDiffKg: number
  absSwingRub: number
  diagnosis: string
}

export const DEMO_VENUES: DemoVenue[] = [
  {
    id: 'sever',
    name: 'Бистро «Север»',
    format: 'Спальный район · 64 места',
    prevRevenue: 2_380_000,
    revenue: 2_460_000,
    plan: 2_400_000,
    orders: 1_640,
    avgItemsPerCheck: 2.35,
    reviewScore: 4.7,
    reviewsTotal: 118,
    peakNote: '13:00–14:30: пик бизнес-ланча',
    revenueWaterfall: {
      trafficDeltaRub: 95_000,
      depthDeltaRub: -28_000,
      priceDeltaRub: 24_000,
      discountDeltaRub: -11_000,
      notes: {
        traffic: '+62 гостя в обед за счёт новой вывески и рассылки по БЦ рядом',
        depth: 'Упала доля напитков в обеденных чеках (с 44% до 36%)',
        price: 'Индексация цен на 2 позиции гриля без потери спроса',
        discount: 'Лишние ручные скидки по карте лояльности на 2 ночных сменах'
      }
    },
    foodCostPct: 27.8,
    prevFoodCostPct: 28.1,
    foodCostNormPct: 28.0,
    wastePct: 1.9,
    overrunRub: -4_920,
    reconciledDiffRub: 0,
    foodCostWaterfall: {
      inflationRub: 14_200,
      productMixRub: -16_400,
      wasteRub: -3_200,
      inventoryGapRub: 480,
      notes: {
        inflation: 'Подорожали сливки 22% (+11.6%) и охлаждённая курица (+7.1%)',
        productMix: 'Гости чаще брали супы и авторские лимонады с высоким валом',
        waste: 'Сократили вечерние списания витрины за счёт дробных заготовок',
        inventoryGap: 'Расхождение ревизии близко к нулю (в пределах погрешности весов)'
      }
    },
    hallActions: [
      'Вернуть автопредложение напитка к бизнес-ланчу (резерв +38 000 ₽/мес)',
      'Поставить запрет ручной скидки >5% без ПИН-кода администратора'
    ]
  },
  {
    id: 'park',
    name: 'Траттория «Парк»',
    format: 'Семейный формат · 92 места',
    prevRevenue: 3_290_000,
    revenue: 3_120_000,
    plan: 3_300_000,
    orders: 1_560,
    avgItemsPerCheck: 2.82,
    reviewScore: 4.3,
    reviewsTotal: 146,
    peakNote: 'ПТ/СБ 19:30–21:00: ожидание горячего 24 мин',
    revenueWaterfall: {
      trafficDeltaRub: -115_000,
      depthDeltaRub: -82_000,
      priceDeltaRub: 45_000,
      discountDeltaRub: -18_000,
      notes: {
        traffic: 'Часть гостей ушла с порога в ПТ/СБ из-за долгой оборачиваемости стола (78 мин)',
        depth: 'При ожидании >20 мин гости отказываются от десерта и второго напитка',
        price: 'Переоценка хитовых паст и ризотто дала +45 000 ₽',
        discount: 'Компенсационные скидки за задержку подачи (+18 000 ₽ за месяц)'
      }
    },
    foodCostPct: 31.4,
    prevFoodCostPct: 28.9,
    foodCostNormPct: 28.5,
    wastePct: 3.2,
    overrunRub: 90_480,
    reconciledDiffRub: 0,
    foodCostWaterfall: {
      inflationRub: 48_600,
      productMixRub: 22_400,
      wasteRub: 11_900,
      inventoryGapRub: 7_580,
      notes: {
        inflation: 'Моцарелла (+18.1%) и оливковое масло (+16.6%) дали 75% удара',
        productMix: 'Сдвиг спроса в сторону мясных позиций без пересмотра меню',
        waste: 'Порча зелени и томатов из-за перезаказа на 4 дня вперёд',
        inventoryGap: 'Незафиксированный в ТТК доп. расход пармезана на пасту'
      }
    },
    hallActions: [
      'Срезать время отдачи горячего в ПТ/СБ с 24 до 16 мин за счёт спец-меню заготовок',
      'Обучить смену зала предлагать десерт за 5 минут до закрытия счёта'
    ]
  },
  {
    id: 'centr',
    name: 'Кофейня «Центр»',
    format: 'Высокий трафик · 28 мест',
    prevRevenue: 1_295_000,
    revenue: 1_380_000,
    plan: 1_300_000,
    orders: 2_300,
    avgItemsPerCheck: 1.74,
    reviewScore: 4.8,
    reviewsTotal: 94,
    peakNote: '08:30–09:45: очередь у бариста-зоны',
    revenueWaterfall: {
      trafficDeltaRub: 68_000,
      depthDeltaRub: 26_000,
      priceDeltaRub: 0,
      discountDeltaRub: -9_000,
      notes: {
        traffic: 'Утренний поток вырос на 110 чеков благодаря предзаказу с собой',
        depth: 'Успешная связка «фильтр-кофе + круассан» увеличила глубину чека',
        price: 'Прайс в этом месяце не менялся',
        discount: 'Агрессивная скидка -30% на всю витрину с 19:00 вместо 20:00'
      }
    },
    foodCostPct: 24.1,
    prevFoodCostPct: 24.8,
    foodCostNormPct: 25.0,
    wastePct: 1.4,
    overrunRub: -12_420,
    reconciledDiffRub: 0,
    foodCostWaterfall: {
      inflationRub: 11_500,
      productMixRub: -18_200,
      wasteRub: -4_900,
      inventoryGapRub: -820,
      notes: {
        inflation: 'Зерно арабика выросло с 1 420 до 1 640 ₽/кг (+15.5%)',
        productMix: 'Высокая доля фильтр-кофе и альтернативных напитков перекрыла рост сырья',
        waste: 'Снизили остаток выпечки на конец смены до 3–4 шт',
        inventoryGap: 'Лёгкий излишек молока по итогам инвентаризации'
      }
    },
    hallActions: [
      'Сдвинуть вечернюю уценку витрины с 19:00 на 20:00 (+9 000 ₽ маржи)',
      'Вынести готовый батч-брю и выпечку на отдельный быстрый расчёт утром'
    ]
  },
  {
    id: 'naberezhnaya',
    name: 'Гриль «Набережная»',
    format: 'Вечерняя посадка · 110 мест',
    prevRevenue: 3_015_000,
    revenue: 2_840_000,
    plan: 3_000_000,
    orders: 1_420,
    avgItemsPerCheck: 2.61,
    reviewScore: 4.2,
    reviewsTotal: 132,
    peakNote: '18:00–20:00: стоп-лист по 3 позициям гриля',
    revenueWaterfall: {
      trafficDeltaRub: -64_000,
      depthDeltaRub: -128_000,
      priceDeltaRub: 38_000,
      discountDeltaRub: -21_000,
      notes: {
        traffic: 'Просадка трафика в ПТ/СБ из-за позднего обновления остатков и стоп-листа',
        depth: 'Когда якорные стейки в стоп-листе, гости не заказывают гарнир и красное вино',
        price: 'Коррекция цены гарниров и соусов (+38 000 ₽)',
        discount: 'Всплеск ручных удалений пречеков в вечернюю смену ПТ'
      }
    },
    foodCostPct: 32.6,
    prevFoodCostPct: 29.3,
    foodCostNormPct: 29.0,
    wastePct: 3.6,
    overrunRub: 102_240,
    reconciledDiffRub: 0,
    foodCostWaterfall: {
      inflationRub: 54_300,
      productMixRub: 21_600,
      wasteRub: 16_800,
      inventoryGapRub: 9_540,
      notes: {
        inflation: 'Говядина вырезка (+17.7%) и лосось (+14.0%) без обновления меню',
        productMix: 'Гости сместились на стейк-сеты с низкой наценкой',
        waste: 'Списание размороженных полуфабрикатов из-за неточного прогноза ПН–СР',
        inventoryGap: 'Недостача по стейкам 4.2 кг (проверить калибровку и пересорт)'
      }
    },
    hallActions: [
      'Синхронизировать остатки гриля с залом к 17:00 — убрать «внезапные» стопы',
      'Разобрать 2 аномальных смены по удалениям чеков с управляющим точки'
    ]
  }
]

export const STAFF_SCORECARD: StaffScoreRow[] = [
  {
    id: 'st1',
    code: 'Официант #01',
    venueId: 'sever',
    venueName: 'Бистро «Север»',
    slot: 'lunch',
    checks: 295,
    avgCheck: 1_590,
    drinksPct: 52,
    dessertsPct: 24,
    slotMedianDrinksPct: 40,
    slotMedianDessertsPct: 18,
    missedRevenueRub: 0,
    coachingInsight: 'Лидер обеденного слота: стабильно предлагает лимонад и кофе сразу после основного заказа.',
    recommendedFocus: 'Снять короткий скрипт первого контакта для обучения новичков.'
  },
  {
    id: 'st2',
    code: 'Официант #04',
    venueId: 'sever',
    venueName: 'Бистро «Север»',
    slot: 'lunch',
    checks: 280,
    avgCheck: 1_360,
    drinksPct: 27,
    dessertsPct: 11,
    slotMedianDrinksPct: 40,
    slotMedianDessertsPct: 18,
    missedRevenueRub: 28_400,
    coachingInsight: 'На таком же потоке гостей в обед теряет 13 п.п. по напиткам к медиане смены: сразу убегает принимать новый стол.',
    recommendedFocus: 'Подтянуть долю чеков с напитками с 27% до 38% (+28 400 ₽/мес).'
  },
  {
    id: 'st3',
    code: 'Официант #07',
    venueId: 'park',
    venueName: 'Траттория «Парк»',
    slot: 'prime',
    checks: 310,
    avgCheck: 2_210,
    drinksPct: 68,
    dessertsPct: 39,
    slotMedianDrinksPct: 58,
    slotMedianDessertsPct: 31,
    missedRevenueRub: 0,
    coachingInsight: 'Эталон вечерней смены: высокий процент второго бокала и десерта к кофе даже в полную посадку.',
    recommendedFocus: 'Закрепить в паре со стажёром в пятничный пик.'
  },
  {
    id: 'st4',
    code: 'Официант #11',
    venueId: 'park',
    venueName: 'Траттория «Парк»',
    slot: 'prime',
    checks: 290,
    avgCheck: 1_810,
    drinksPct: 44,
    dessertsPct: 19,
    slotMedianDrinksPct: 58,
    slotMedianDessertsPct: 31,
    missedRevenueRub: 46_800,
    coachingInsight: 'Регулярно «сбрасывает» допродажу десерта при задержке кухни вместо предложения комплимента/напитка.',
    recommendedFocus: 'Внедрить речевой модуль паузы и поднять десерты с 19% до 29% (+46 800 ₽/мес).'
  },
  {
    id: 'st5',
    code: 'Бариста-кассир #02',
    venueId: 'centr',
    venueName: 'Кофейня «Центр»',
    slot: 'lunch',
    checks: 640,
    avgCheck: 645,
    drinksPct: 92,
    dessertsPct: 41,
    slotMedianDrinksPct: 88,
    slotMedianDessertsPct: 33,
    missedRevenueRub: 0,
    coachingInsight: 'Отличное знание связки «кофе + тёплый круассан» без замедления утренней очереди.',
    recommendedFocus: 'Сохранить подход; тестировать апселл альтернативного молока.'
  },
  {
    id: 'st6',
    code: 'Бариста-кассир #05',
    venueId: 'centr',
    venueName: 'Кофейня «Центр»',
    slot: 'lunch',
    checks: 590,
    avgCheck: 540,
    drinksPct: 86,
    dessertsPct: 22,
    slotMedianDrinksPct: 88,
    slotMedianDessertsPct: 33,
    missedRevenueRub: 18_900,
    coachingInsight: 'В утреннем потоке пробивает напиток молча, не предлагая быструю выпечку с витрины.',
    recommendedFocus: 'Фокус на одном вопросе «Добавим тёплую слойку?» (+18 900 ₽/мес).'
  },
  {
    id: 'st7',
    code: 'Официант #14',
    venueId: 'naberezhnaya',
    venueName: 'Гриль «Набережная»',
    slot: 'prime',
    checks: 265,
    avgCheck: 2_280,
    drinksPct: 71,
    dessertsPct: 32,
    slotMedianDrinksPct: 60,
    slotMedianDessertsPct: 26,
    missedRevenueRub: 0,
    coachingInsight: 'Грамотно переводит гостей со стоп-листа на альтернативный стейк с гарниром без потери чека.',
    recommendedFocus: 'Передать матрицу замен стоп-листа всей вечерней смене.'
  },
  {
    id: 'st8',
    code: 'Официант #18',
    venueId: 'naberezhnaya',
    venueName: 'Гриль «Набережная»',
    slot: 'prime',
    checks: 255,
    avgCheck: 1_790,
    drinksPct: 46,
    dessertsPct: 16,
    slotMedianDrinksPct: 60,
    slotMedianDessertsPct: 26,
    missedRevenueRub: 44_200,
    coachingInsight: 'Больше всего ручных отмен (4.8% при норме ≤1.5%) и слабые продажи красного вина к грилю.',
    recommendedFocus: 'Проверить смены на ошибки пробития и поработать по винной карте (+44 200 ₽/мес).'
  },
  {
    id: 'st9',
    code: 'Официант #08',
    venueId: 'park',
    venueName: 'Траттория «Парк»',
    slot: 'lunch',
    checks: 315,
    avgCheck: 1_640,
    drinksPct: 48,
    dessertsPct: 23,
    slotMedianDrinksPct: 39,
    slotMedianDessertsPct: 17,
    missedRevenueRub: 0,
    coachingInsight: 'Эталон дневной смены: предлагает домашний лимонад или эспрессо сразу вместе с бизнес-ланчем.',
    recommendedFocus: 'Передать короткую связку «ланч + кофе» новым официантам зала.'
  },
  {
    id: 'st10',
    code: 'Официант #12',
    venueId: 'park',
    venueName: 'Траттория «Парк»',
    slot: 'lunch',
    checks: 295,
    avgCheck: 1_410,
    drinksPct: 26,
    dessertsPct: 10,
    slotMedianDrinksPct: 39,
    slotMedianDessertsPct: 17,
    missedRevenueRub: 24_600,
    coachingInsight: 'На потоке деловых обедов пробивает только супы и горячее, теряя 13 п.п. по напиткам к медиане смены.',
    recommendedFocus: 'Довести долю чеков с напитками в обед с 26% до 38% (+24 600 ₽/мес).'
  },
  {
    id: 'st11',
    code: 'Официант #15',
    venueId: 'naberezhnaya',
    venueName: 'Гриль «Набережная»',
    slot: 'lunch',
    checks: 240,
    avgCheck: 1_720,
    drinksPct: 46,
    dessertsPct: 21,
    slotMedianDrinksPct: 38,
    slotMedianDessertsPct: 16,
    missedRevenueRub: 0,
    coachingInsight: 'Стабильно продаёт морсы и кофе к дневным стейк-ланчам без увеличения времени обслуживания стола.',
    recommendedFocus: 'Сохранить темп и фиксировать время подачи в пик 13:00–14:30.'
  },
  {
    id: 'st12',
    code: 'Официант #19',
    venueId: 'naberezhnaya',
    venueName: 'Гриль «Набережная»',
    slot: 'lunch',
    checks: 230,
    avgCheck: 1_460,
    drinksPct: 25,
    dessertsPct: 9,
    slotMedianDrinksPct: 38,
    slotMedianDessertsPct: 16,
    missedRevenueRub: 26_200,
    coachingInsight: 'Забывает предлагать напитки гостям с бизнес-ланчем и редко выносит витрину десертов после горячего.',
    recommendedFocus: 'Отработать базовое предложение напитка при приёме заказа (+26 200 ₽/мес).'
  },
  {
    id: 'st13',
    code: 'Официант #03',
    venueId: 'sever',
    venueName: 'Бистро «Север»',
    slot: 'prime',
    checks: 305,
    avgCheck: 2_040,
    drinksPct: 64,
    dessertsPct: 34,
    slotMedianDrinksPct: 54,
    slotMedianDessertsPct: 27,
    missedRevenueRub: 0,
    coachingInsight: 'Лидер вечерней смены: высокий процент второго напитка и тёплых десертов у компаний по ПТ и СБ.',
    recommendedFocus: 'Ставить на самые нагруженные столы зала в пятничный прайм.'
  },
  {
    id: 'st14',
    code: 'Официант #06',
    venueId: 'sever',
    venueName: 'Бистро «Север»',
    slot: 'prime',
    checks: 285,
    avgCheck: 1_710,
    drinksPct: 41,
    dessertsPct: 18,
    slotMedianDrinksPct: 54,
    slotMedianDessertsPct: 27,
    missedRevenueRub: 31_500,
    coachingInsight: 'В вечерней посадке редко предлагает повторить напиток после подачи основного блюда.',
    recommendedFocus: 'Поднять повторный напиток и десерты до медианы вечерней смены (+31 500 ₽/мес).'
  },
  {
    id: 'st15',
    code: 'Бариста-кассир #03',
    venueId: 'centr',
    venueName: 'Кофейня «Центр»',
    slot: 'prime',
    checks: 410,
    avgCheck: 710,
    drinksPct: 91,
    dessertsPct: 46,
    slotMedianDrinksPct: 86,
    slotMedianDessertsPct: 36,
    missedRevenueRub: 0,
    coachingInsight: 'Хорошо продаёт вечерние наборы «фильтр или раф + тарт» для гостей на прогулке и после работы.',
    recommendedFocus: 'Масштабировать связку на кассу выходного дня.'
  },
  {
    id: 'st16',
    code: 'Бариста-кассир #08',
    venueId: 'centr',
    venueName: 'Кофейня «Центр»',
    slot: 'prime',
    checks: 380,
    avgCheck: 590,
    drinksPct: 83,
    dessertsPct: 24,
    slotMedianDrinksPct: 86,
    slotMedianDessertsPct: 36,
    missedRevenueRub: 16_400,
    coachingInsight: 'Вечером пробивает чистый кофе без предложения витрины, хотя очередь за кассой уже спала.',
    recommendedFocus: 'Предлагать свежую выпечку или десерт к вечернему кофе (+16 400 ₽/мес).'
  }
]

export const HEATMAP_CELLS: HeatmapSlotCell[] = [
  { day: 'ПН', slot: 'Утро', venueId: 'all', loadPct: 42, avgChecks: 18, avgTableTurnMin: 22, tag: 'normal', insight: 'Ровный утренний поток в «Центре», спальные точки загружены на 20%.' },
  { day: 'ПН', slot: 'Обед', venueId: 'all', loadPct: 68, avgChecks: 54, avgTableTurnMin: 38, tag: 'normal', insight: 'Стандартный бизнес-ланч, запас по кухне +25%.' },
  { day: 'ПН', slot: '15–18', venueId: 'all', loadPct: 21, avgChecks: 12, avgTableTurnMin: 44, tag: 'dead', insight: 'Мёртвое окно: 3 лишних смены в зале при минимальной посадке. Рекомендация — сдвинуть вывод 1 официанта на 17:30.' },
  { day: 'ПН', slot: 'Вечер', venueId: 'all', loadPct: 48, avgChecks: 34, avgTableTurnMin: 56, tag: 'normal', insight: 'Спокойный вечер; точка опоры — комбо для компаний.' },

  { day: 'СР', slot: 'Утро', venueId: 'all', loadPct: 46, avgChecks: 21, avgTableTurnMin: 21, tag: 'normal', insight: 'Рост предзаказов кофе с собой на 12% относительно понедельника.' },
  { day: 'СР', slot: 'Обед', venueId: 'all', loadPct: 79, avgChecks: 67, avgTableTurnMin: 41, tag: 'normal', insight: 'Высокая плотность ланчей в «Севере» и «Парке».' },
  { day: 'СР', slot: '15–18', venueId: 'all', loadPct: 24, avgChecks: 14, avgTableTurnMin: 46, tag: 'dead', insight: 'Мёртвое окно: хорошее место для акции «Кофе + десерт» по фикс-цене для удалёнщиков.' },
  { day: 'СР', slot: 'Вечер', venueId: 'all', loadPct: 61, avgChecks: 46, avgTableTurnMin: 61, tag: 'normal', insight: 'Стабильная средняя посадка.' },

  { day: 'ПТ', slot: 'Утро', venueId: 'all', loadPct: 44, avgChecks: 20, avgTableTurnMin: 20, tag: 'normal', insight: 'Утро без отклонений.' },
  { day: 'ПТ', slot: 'Обед', venueId: 'all', loadPct: 84, avgChecks: 72, avgTableTurnMin: 44, tag: 'normal', insight: 'Сильный предвыходной обед, важен контроль времени отдачи супов.' },
  { day: 'ПТ', slot: '15–18', venueId: 'all', loadPct: 38, avgChecks: 26, avgTableTurnMin: 49, tag: 'normal', insight: 'Плавный разогрев перед вечерней посадкой.' },
  { day: 'ПТ', slot: 'Вечер', venueId: 'all', loadPct: 96, avgChecks: 89, avgTableTurnMin: 78, tag: 'peak', insight: 'Перегретый пик: стол занят 78 мин вместо целевых 60 мин. Потеря 11–14 столов за вечер в «Парке» и «Набережной».' },

  { day: 'СБ', slot: 'Утро', venueId: 'all', loadPct: 52, avgChecks: 29, avgTableTurnMin: 34, tag: 'normal', insight: 'Семейные завтраки набирают оборот с 10:00.' },
  { day: 'СБ', slot: 'Обед', venueId: 'all', loadPct: 88, avgChecks: 76, avgTableTurnMin: 58, tag: 'peak', insight: 'Плотная дневная семейная посадка.' },
  { day: 'СБ', slot: '15–18', venueId: 'all', loadPct: 72, avgChecks: 59, avgTableTurnMin: 62, tag: 'normal', insight: 'В отличие от буден, в СБ провала нет — смену нужно держать полной.' },
  { day: 'СБ', slot: 'Вечер', venueId: 'all', loadPct: 94, avgChecks: 85, avgTableTurnMin: 76, tag: 'peak', insight: 'Перегретый пик: стоп-лист после 19:00 снижает средний чек на 14%.' }
]

export const MARKET_BASKET_PAIRS: BasketPair[] = [
  {
    id: 'mb1',
    venueIds: ['sever', 'park'],
    itemA: 'Паста с креветками',
    itemB: 'Лимонад маракуйя',
    lift: 2.8,
    attachPct: 34,
    marginPerPairRub: 590,
    action: 'Вывести в меню рекомендацией официанта при заказе острой/морской пасты'
  },
  {
    id: 'mb2',
    venueIds: ['naberezhnaya'],
    itemA: 'Стейк Рибай',
    itemB: 'Картофель гриль с трюфелем',
    lift: 3.4,
    attachPct: 62,
    marginPerPairRub: 1_240,
    action: 'Добавить автоматическое окно выбора гарнира на кассе (увеличит прикрепление до 75%)'
  },
  {
    id: 'mb3',
    venueIds: ['centr'],
    itemA: 'Фильтр-кофе 300 мл',
    itemB: 'Миндальный круассан',
    lift: 2.3,
    attachPct: 41,
    marginPerPairRub: 285,
    action: 'Закрепить в утреннем комбо до 11:30'
  }
]

export const ANCHOR_STOPS: AnchorStopImpact[] = [
  {
    dish: 'Стейк Рибай',
    venueName: 'Гриль «Набережная»',
    stopHoursPerMonth: 19,
    checkDropRub: -680,
    monthlyLossRub: 92_000,
    mitigation: 'Неснижаемый страховой остаток 12 порций на ПТ/СБ'
  },
  {
    dish: 'Паста Карбонара',
    venueName: 'Траттория «Парк»',
    stopHoursPerMonth: 11,
    checkDropRub: -390,
    monthlyLossRub: 41_500,
    mitigation: 'Сверка остатка пармезана и бекона перед сменой в 16:00'
  },
  {
    dish: 'Том Ям с креветкой',
    venueName: 'Бистро «Север»',
    stopHoursPerMonth: 9,
    checkDropRub: -310,
    monthlyLossRub: 29_400,
    mitigation: 'Увеличить дневную заготовку основы бульона в СР–ПТ'
  },
  {
    dish: 'Миндальный круассан',
    venueName: 'Кофейня «Центр»',
    stopHoursPerMonth: 14,
    checkDropRub: -210,
    monthlyLossRub: 24_800,
    mitigation: 'Увеличить утреннюю выпечку на +15 шт в ВТ–ПТ'
  }
]

export const MENU_ENGINEERING_DISHES: MenuEngineeringDish[] = [
  {
    id: 'd1',
    name: 'Том Ям с креветкой',
    category: 'Супы',
    venueIds: ['sever', 'naberezhnaya'],
    quadrant: 'plowhorse',
    monthlyUnits: 680,
    priceRub: 640,
    costRub: 224,
    marginRub: 416,
    foodCostPct: 35.0,
    recommendation: 'Лошадка: берут часто, фудкост 35%. Кандидат на мягкое повышение цены на +5–7%.'
  },
  {
    id: 'd2',
    name: 'Паста с моцареллой и томатами',
    category: 'Горячее',
    venueIds: ['park'],
    quadrant: 'plowhorse',
    monthlyUnits: 540,
    priceRub: 590,
    costRub: 201,
    marginRub: 389,
    foodCostPct: 34.1,
    recommendation: 'Лошадка: удорожание сыра съело маржу. Повышение на +6% возвращает +19 000 ₽/мес.'
  },
  {
    id: 'd3',
    name: 'Бургер фирменный с картофелем',
    category: 'Гриль',
    venueIds: ['sever', 'naberezhnaya'],
    quadrant: 'plowhorse',
    monthlyUnits: 720,
    priceRub: 690,
    costRub: 248,
    marginRub: 442,
    foodCostPct: 35.9,
    recommendation: 'Лошадка: главный генератор трафика. Тест +40 ₽ к прайсу + доп. соус.'
  },
  {
    id: 'd9',
    name: 'Раф классический 350 мл',
    category: 'Напитки',
    venueIds: ['centr'],
    quadrant: 'plowhorse',
    monthlyUnits: 610,
    priceRub: 340,
    costRub: 118,
    marginRub: 222,
    foodCostPct: 34.7,
    recommendation: 'Лошадка: удорожание сливок и зерна. Повышение на +20 ₽ окупает сырьё с запасом.'
  },
  {
    id: 'd4',
    name: 'Фильтр-кофе авторский',
    category: 'Напитки',
    venueIds: ['centr', 'sever'],
    quadrant: 'star',
    monthlyUnits: 1_240,
    priceRub: 260,
    costRub: 52,
    marginRub: 208,
    foodCostPct: 20.0,
    recommendation: 'Звезда: высокая популярность и низкий фудкост. Держать на виду в меню и у кассы.'
  },
  {
    id: 'd5',
    name: 'Тирамису классический',
    category: 'Десерты',
    venueIds: ['park', 'sever'],
    quadrant: 'star',
    monthlyUnits: 490,
    priceRub: 460,
    costRub: 97,
    marginRub: 363,
    foodCostPct: 21.1,
    recommendation: 'Звезда: один из главных драйверов вечернего чека. Закрепить обязательное предложение официантами.'
  },
  {
    id: 'd6',
    name: 'Лосось на гриле со спаржей',
    category: 'Гриль',
    venueIds: ['naberezhnaya', 'park'],
    quadrant: 'puzzle',
    monthlyUnits: 145,
    priceRub: 1_190,
    costRub: 310,
    marginRub: 880,
    foodCostPct: 26.1,
    recommendation: 'Загадка: огромная маржа 880 ₽ на порцию, но низкие продажи. Нужен фото-блок и рекомендация зала.'
  },
  {
    id: 'd7',
    name: 'Тартар из говядины с трюфелем',
    category: 'Закуски',
    venueIds: ['naberezhnaya'],
    quadrant: 'puzzle',
    monthlyUnits: 110,
    priceRub: 790,
    costRub: 205,
    marginRub: 585,
    foodCostPct: 25.9,
    recommendation: 'Загадка: высокая маржа. Предлагать в стол как стартер к вину.'
  },
  {
    id: 'd8',
    name: 'Салат с артишоком и фенхелем',
    category: 'Салаты',
    venueIds: ['park', 'naberezhnaya'],
    quadrant: 'dog',
    monthlyUnits: 52,
    priceRub: 520,
    costRub: 229,
    marginRub: 291,
    foodCostPct: 44.0,
    recommendation: 'Собака: редкие заказы и списания фенхеля. Вывести из меню в ближайшем обновлении.'
  }
]

export const SUPPLIER_ARBITRAGE: SupplierArbitrageRow[] = [
  {
    id: 'arb1',
    sku: 'Сыр моцарелла блок, 1 кг',
    bestVenue: 'Бистро «Север»',
    bestSupplier: 'МолокоОпт',
    bestPriceRub: 695,
    overpayVenue: 'Траттория «Парк»',
    overpayVenueId: 'park',
    overpaySupplier: 'СырПром',
    overpayPriceRub: 815,
    spreadPct: 17.3,
    monthlyOverpayRub: 34_800,
    rootCause: 'Заявка оформлялась напрямую управляющим в СырПром вместо единого прайса сети.'
  },
  {
    id: 'arb2',
    sku: 'Лосось охлаждённый тушка, 1 кг',
    bestVenue: 'Траттория «Парк»',
    bestSupplier: 'НордФиш',
    bestPriceRub: 1_310,
    overpayVenue: 'Гриль «Набережная»',
    overpayVenueId: 'naberezhnaya',
    overpaySupplier: 'ФишЛогистик',
    overpayPriceRub: 1_470,
    spreadPct: 12.2,
    monthlyOverpayRub: 28_800,
    rootCause: 'Экстренный дозаказ по пятницам у резервного поставщика без фиксации лимита цены.'
  },
  {
    id: 'arb3',
    sku: 'Масло оливковое Extra Virgin, 5 л',
    bestVenue: 'Бистро «Север»',
    bestSupplier: 'ЮгОпт',
    bestPriceRub: 4_180,
    overpayVenue: 'Траттория «Парк»',
    overpayVenueId: 'park',
    overpaySupplier: 'ИмпортТрейд',
    overpayPriceRub: 4_780,
    spreadPct: 14.4,
    monthlyOverpayRub: 19_200,
    rootCause: 'Разные единицы фасовки в 1С помешали увидеть разницу цены за литр при сверке счетов.'
  }
]

export const INVENTORY_SWINGS: InventorySwingRow[] = [
  {
    id: 'inv1',
    sku: 'Вырезка говяжья с/м, кг',
    venueId: 'naberezhnaya',
    venueName: 'Гриль «Набережная»',
    prevMonthDiffKg: -6.4,
    currMonthDiffKg: 5.8,
    absSwingRub: 22_690,
    diagnosis: 'Типичные «качели»: недосчёт остатка при прошлой ревизии или пересортица с тонким краем.'
  },
  {
    id: 'inv2',
    sku: 'Сыр пармезан, кг',
    venueId: 'park',
    venueName: 'Траттория «Парк»',
    prevMonthDiffKg: -4.1,
    currMonthDiffKg: -3.9,
    absSwingRub: 14_400,
    diagnosis: 'Системный минус 2 месяца подряд: повара кладут граммовку на глаз сверх ТТК — нужна правка норматива или мерная ложка.'
  },
  {
    id: 'inv3',
    sku: 'Зерно арабика бленд, кг',
    venueId: 'centr',
    venueName: 'Кофейня «Центр»',
    prevMonthDiffKg: 1.8,
    currMonthDiffKg: -2.1,
    absSwingRub: 6_396,
    diagnosis: 'Переходящая сменная тара не попадает вовремя в ночной бланк пересчёта.'
  }
]

export const OFFER_METHODOLOGY = [
  {
    badge: 'Живой показ и запись',
    title: 'Вебинар на демо + запись «на память»',
    detail:
      'Начинаем с 10-минутного разбора реальной задачи на экране. После встречи остаётся видеозапись, к которой удобно вернуться в своём темпе.'
  },
  {
    badge: 'Для исследователей',
    title: 'Поддерживающий мини-сайт',
    detail:
      'Интерактивная карта окна, словарь терминов с фильтром по уровню («База» и «Продвинутый»), 16 копируемых промптов, инструкция по Skills и шаблоны правил.'
  },
  {
    badge: 'Для линейного чтения',
    title: 'Отдельный A4 PDF-справочник (7 стр.)',
    detail:
      'Аккуратно свёрстанная памятка для тех, кто любит читать последовательно с первой до последней страницы или держать под рукой на столе.'
  },
  {
    badge: 'Закрепление руками',
    title: 'Мини-практикум (15–20 мин) + чат',
    detail:
      'В конце лекции выдаём короткое задание в двух уровнях (общий и для аналитиков). Первые скрипты и вопросы разбираем в Telegram-чате.'
  }
]

export const OFFER_STAGES = [
  {
    stage: 'Этап 1 · Вебинар (95 мин)',
    audience: 'Вся команда + блок «Под капотом» для офиса и аналитиков',
    contents:
      '10-мин живое демо, 7 базовых правил (ChatGPT Work и Codex, режимы Ask/Plan/Agent, Dictate и Voice, песочница, модели + Fast ×2, гибрид, AGENTS.md), далее углублённый разбор лимитов, Skills (каталог Codex и skills.sh, напр. humanizer), MCP/Plugins, Tasks и мини-практикум.',
    deliverable: 'Запись + закрытый мини-сайт + A4 PDF + чат поддержки'
  },
  {
    stage: 'Этап 2 · Живой воркшоп (90–120 мин)',
    audience: 'Операционный блок, управляющие, финансы, закупки, руководство',
    contents:
      'Работа с обезличенными выгрузками заказчика: агент проектирует схему расчёта, Python считает 100% строк со сверкой 0.00 ₽, затем вместе разбираем аномалии и собираем два управленческих дашборда и презентацию в фирменном стиле через скилл slides.',
    deliverable: 'Два BI-дашборда (Зал и Кухня) + презентация + корпоративная надстройка скилла slides + Memory Bank Lite'
  }
]
