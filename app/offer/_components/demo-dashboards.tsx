'use client'

import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import {
  ANCHOR_STOPS,
  DEMO_VENUES,
  HEATMAP_CELLS,
  INVENTORY_SWINGS,
  MARKET_BASKET_PAIRS,
  MENU_ENGINEERING_DISHES,
  STAFF_SCORECARD,
  SUPPLIER_ARBITRAGE,
  type DemoVenue,
  type Quadrant,
  type WorkSlot
} from '../_lib/demo-data'

type DashboardTabId = 'hall' | 'kitchen'
type SlotFilter = 'all' | WorkSlot
type QuadrantFilter = 'all' | Quadrant
type RevFactorKey = 'traffic' | 'depth' | 'price' | 'discount'
type FcFactorKey = 'inflation' | 'productMix' | 'waste' | 'inventoryGap'

const DASHBOARD_TABS: { id: DashboardTabId; label: string }[] = [
  { id: 'hall', label: 'Дашборд 1 · Зал и продажи' },
  { id: 'kitchen', label: 'Дашборд 2 · Кухня, фудкост и закупки' }
]

const QUADRANT_META: Record<Quadrant, { label: string; badgeClass: string }> = {
  star: { label: 'Звезда', badgeClass: 'badge-base' },
  plowhorse: { label: 'Лошадка', badgeClass: 'badge-advanced' },
  puzzle: { label: 'Загадка', badgeClass: 'badge-slate' },
  dog: { label: 'Собака', badgeClass: 'badge-neutral' }
}

const HEATMAP_DAYS = ['ПН', 'СР', 'ПТ', 'СБ'] as const
const HEATMAP_SLOTS = ['Утро', 'Обед', '15–18', 'Вечер'] as const

function formatRub(value: number, withSign = false): string {
  const rounded = Math.round(value)
  const sign = withSign
    ? rounded > 0
      ? '+'
      : rounded < 0
        ? '−'
        : ''
    : rounded < 0
      ? '−'
      : ''
  const abs = Math.abs(rounded)
  return `${sign}${new Intl.NumberFormat('ru-RU').format(abs)} ₽`
}

function pluralizeDishes(count: number): string {
  const mod100 = count % 100
  const mod10 = count % 10
  if (mod100 >= 11 && mod100 <= 14) {
    return `${count} блюд`
  }
  if (mod10 === 1) {
    return `${count} блюдо`
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return `${count} блюда`
  }
  return `${count} блюд`
}

export function DemoDashboards() {
  const [selectedVenueId, setSelectedVenueId] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<DashboardTabId>('hall')
  const [activeRevFactor, setActiveRevFactor] = useState<RevFactorKey>('depth')
  const [activeFcFactor, setActiveFcFactor] =
    useState<FcFactorKey>('inflation')
  const [slotFilter, setSlotFilter] = useState<SlotFilter>('all')
  const [quadrantFilter, setQuadrantFilter] = useState<QuadrantFilter>('all')
  const [priceLiftPct, setPriceLiftPct] = useState<number>(6)
  const [demandRetentionPct, setDemandRetentionPct] = useState<number>(95)
  const [selectedHeatKey, setSelectedHeatKey] = useState<string>('ПТ-Вечер')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const selectedVenues: DemoVenue[] = useMemo(() => {
    if (selectedVenueId === 'all') {
      return DEMO_VENUES
    }
    const found = DEMO_VENUES.find((v) => v.id === selectedVenueId)
    return found ? [found] : DEMO_VENUES
  }, [selectedVenueId])

  const venueIdsSet = useMemo(
    () => new Set(selectedVenues.map((v) => v.id)),
    [selectedVenues]
  )

  const aggregate = useMemo(() => {
    const totalPrevRevenue = selectedVenues.reduce(
      (s, v) => s + v.prevRevenue,
      0
    )
    const totalRevenue = selectedVenues.reduce((s, v) => s + v.revenue, 0)
    const totalPlan = selectedVenues.reduce((s, v) => s + v.plan, 0)
    const totalOrders = selectedVenues.reduce((s, v) => s + v.orders, 0)
    const avgCheck = totalOrders > 0 ? totalRevenue / totalOrders : 0
    const avgItemsPerCheck =
      totalOrders > 0
        ? selectedVenues.reduce((s, v) => s + v.avgItemsPerCheck * v.orders, 0) /
          totalOrders
        : 0
    const revDeltaVsPrev = totalRevenue - totalPrevRevenue
    const revDeltaPct =
      totalPrevRevenue > 0 ? (revDeltaVsPrev / totalPrevRevenue) * 100 : 0
    const planPct = totalPlan > 0 ? (totalRevenue / totalPlan) * 100 : 0

    const revWaterfall = {
      traffic: selectedVenues.reduce(
        (s, v) => s + v.revenueWaterfall.trafficDeltaRub,
        0
      ),
      depth: selectedVenues.reduce(
        (s, v) => s + v.revenueWaterfall.depthDeltaRub,
        0
      ),
      price: selectedVenues.reduce(
        (s, v) => s + v.revenueWaterfall.priceDeltaRub,
        0
      ),
      discount: selectedVenues.reduce(
        (s, v) => s + v.revenueWaterfall.discountDeltaRub,
        0
      )
    }

    const weightedFoodCost =
      totalRevenue > 0
        ? selectedVenues.reduce((s, v) => s + v.foodCostPct * v.revenue, 0) /
          totalRevenue
        : 0
    const weightedNormFoodCost =
      totalRevenue > 0
        ? selectedVenues.reduce((s, v) => s + v.foodCostNormPct * v.revenue, 0) /
          totalRevenue
        : 0
    const totalOverrun = selectedVenues.reduce((s, v) => s + v.overrunRub, 0)
    const totalReconciledDiff = selectedVenues.reduce(
      (s, v) => s + v.reconciledDiffRub,
      0
    )

    const fcWaterfall = {
      inflation: selectedVenues.reduce(
        (s, v) => s + v.foodCostWaterfall.inflationRub,
        0
      ),
      productMix: selectedVenues.reduce(
        (s, v) => s + v.foodCostWaterfall.productMixRub,
        0
      ),
      waste: selectedVenues.reduce(
        (s, v) => s + v.foodCostWaterfall.wasteRub,
        0
      ),
      inventoryGap: selectedVenues.reduce(
        (s, v) => s + v.foodCostWaterfall.inventoryGapRub,
        0
      )
    }

    const filteredStaff = STAFF_SCORECARD.filter(
      (st) =>
        venueIdsSet.has(st.venueId) &&
        (slotFilter === 'all' || st.slot === slotFilter)
    )
    const moneyOnFloorRub = STAFF_SCORECARD.filter((st) =>
      venueIdsSet.has(st.venueId)
    ).reduce((s, st) => s + st.missedRevenueRub, 0)

    const basketPairs = MARKET_BASKET_PAIRS.filter((p) =>
      p.venueIds.some((id) => venueIdsSet.has(id))
    )
    const anchorStops = ANCHOR_STOPS.filter((a) =>
      selectedVenues.some((v) => v.name === a.venueName)
    )

    const venueDishes = MENU_ENGINEERING_DISHES.filter((d) =>
      d.venueIds.some((id) => venueIdsSet.has(id))
    ).map((dish) => {
      const matchingVenuesCount = dish.venueIds.filter((id) =>
        venueIdsSet.has(id)
      ).length
      const scale =
        selectedVenueId === 'all'
          ? 1
          : matchingVenuesCount / dish.venueIds.length
      return {
        ...dish,
        scopedUnits: Math.round(dish.monthlyUnits * scale)
      }
    })

    const filteredDishes = venueDishes.filter(
      (d) => quadrantFilter === 'all' || d.quadrant === quadrantFilter
    )

    const plowhorses = venueDishes.filter((d) => d.quadrant === 'plowhorse')

    let plowBaseRev = 0
    let plowBaseCogs = 0
    let plowBaseProfit = 0
    let plowNewRev = 0
    let plowNewCogs = 0
    let plowNewProfit = 0

    for (const dish of plowhorses) {
      const units = dish.scopedUnits
      const baseP = dish.priceRub
      const cogs = dish.costRub
      const newUnits = units * (demandRetentionPct / 100)
      const newPrice = baseP * (1 + priceLiftPct / 100)

      plowBaseRev += units * baseP
      plowBaseCogs += units * cogs
      plowBaseProfit += units * (baseP - cogs)

      plowNewRev += newUnits * newPrice
      plowNewCogs += newUnits * cogs
      plowNewProfit += newUnits * (newPrice - cogs)
    }

    const simProfitDeltaRub = plowNewProfit - plowBaseProfit
    const baseTotalCogs = totalRevenue * (weightedFoodCost / 100)
    const newTotalRev = totalRevenue + (plowNewRev - plowBaseRev)
    const newTotalCogs = baseTotalCogs + (plowNewCogs - plowBaseCogs)
    const newFoodCostPct =
      newTotalRev > 0 ? (newTotalCogs / newTotalRev) * 100 : weightedFoodCost
    const simFoodCostDeltaPp = newFoodCostPct - weightedFoodCost

    const arbitrageRows =
      selectedVenueId === 'all'
        ? SUPPLIER_ARBITRAGE
        : SUPPLIER_ARBITRAGE.filter((r) => r.overpayVenueId === selectedVenueId)

    const swingRows = INVENTORY_SWINGS.filter((r) => venueIdsSet.has(r.venueId))

    return {
      totalRevenue,
      totalPlan,
      totalOrders,
      avgCheck,
      avgItemsPerCheck,
      revDeltaVsPrev,
      revDeltaPct,
      planPct,
      revWaterfall,
      weightedFoodCost,
      weightedNormFoodCost,
      totalOverrun,
      totalReconciledDiff,
      fcWaterfall,
      filteredStaff,
      moneyOnFloorRub,
      basketPairs,
      anchorStops,
      filteredDishes,
      plowhorseCount: plowhorses.length,
      simProfitDeltaRub,
      simFoodCostDeltaPp,
      newFoodCostPct,
      arbitrageRows,
      swingRows
    }
  }, [
    selectedVenues,
    venueIdsSet,
    slotFilter,
    quadrantFilter,
    priceLiftPct,
    demandRetentionPct,
    selectedVenueId
  ])

  const selectedHeatCell = useMemo(() => {
    const [day, slot] = selectedHeatKey.split('-')
    return (
      HEATMAP_CELLS.find((c) => c.day === day && c.slot === slot) ??
      HEATMAP_CELLS[0]
    )
  }, [selectedHeatKey])

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % DASHBOARD_TABS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + DASHBOARD_TABS.length) % DASHBOARD_TABS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = DASHBOARD_TABS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const next = DASHBOARD_TABS[nextIndex]
      setActiveTab(next.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  const revFactorsMeta: { key: RevFactorKey; label: string; value: number }[] = [
    {
      key: 'traffic',
      label: '1. Трафик (число чеков)',
      value: aggregate.revWaterfall.traffic
    },
    {
      key: 'depth',
      label: '2. Глубина чека (позиций)',
      value: aggregate.revWaterfall.depth
    },
    {
      key: 'price',
      label: '3. Средняя цена позиции',
      value: aggregate.revWaterfall.price
    },
    {
      key: 'discount',
      label: '4. Скидки и отмены',
      value: aggregate.revWaterfall.discount
    }
  ]

  const fcFactorsMeta: { key: FcFactorKey; label: string; value: number }[] = [
    {
      key: 'inflation',
      label: '1. Инфляция закупок',
      value: aggregate.fcWaterfall.inflation
    },
    {
      key: 'productMix',
      label: '2. Сдвиг спроса (Mix)',
      value: aggregate.fcWaterfall.productMix
    },
    {
      key: 'waste',
      label: '3. Списания кухни',
      value: aggregate.fcWaterfall.waste
    },
    {
      key: 'inventoryGap',
      label: '4. Разрыв инвентаризации',
      value: aggregate.fcWaterfall.inventoryGap
    }
  ]

  return (
    <div className="demo-frame">
      <div className="demo-topbar">
        <div>
          <span className="badge badge-advanced" style={{ marginBottom: '6px' }}>
            Демо-аналитика уровня MoZG / Tenzo · 4 вымышленных точки
          </span>
          <h3 style={{ margin: 0, fontSize: '1.14rem' }}>
            Раскладка причин в рублях — нажимайте на блоки и строки
          </h3>
        </div>

        <div
          className="filter-bar"
          style={{ marginBottom: 0 }}
          role="group"
          aria-label="Фильтр по заведениям сети"
        >
          <button
            type="button"
            aria-pressed={selectedVenueId === 'all'}
            className={`filter-chip ${selectedVenueId === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedVenueId('all')}
          >
            Вся сеть (4)
          </button>
          {DEMO_VENUES.map((venue) => (
            <button
              key={venue.id}
              type="button"
              aria-pressed={selectedVenueId === venue.id}
              className={`filter-chip ${
                selectedVenueId === venue.id ? 'is-active' : ''
              }`}
              onClick={() => setSelectedVenueId(venue.id)}
            >
              {venue.name}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-tab-row" role="tablist" aria-label="Выбор дашборда">
        {DASHBOARD_TABS.map((tab, index) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={`demo-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`demo-panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`demo-tab-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        id="demo-panel-hall"
        role="tabpanel"
        aria-labelledby="demo-tab-hall"
        tabIndex={0}
        hidden={activeTab !== 'hall'}
      >
        <div className="demo-kpi-grid">
          <div className="demo-kpi">
            <div className="demo-kpi-label">Чистая выручка vs прошлый мес.</div>
            <div className="demo-kpi-value">
              {formatRub(aggregate.totalRevenue)}
            </div>
            <div
              className={`demo-kpi-sub ${
                aggregate.revDeltaVsPrev >= 0 ? 'is-good' : 'is-warn'
              }`}
            >
              {formatRub(aggregate.revDeltaVsPrev, true)} (
              {aggregate.revDeltaPct >= 0 ? '+' : ''}
              {aggregate.revDeltaPct.toFixed(1)}%) · План{' '}
              {aggregate.planPct.toFixed(1)}%
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">Средний чек и глубина</div>
            <div className="demo-kpi-value">
              {formatRub(aggregate.avgCheck)}
            </div>
            <div className="demo-kpi-sub">
              {aggregate.avgItemsPerCheck.toFixed(2)} поз./чек ·{' '}
              {new Intl.NumberFormat('ru-RU').format(aggregate.totalOrders)}{' '}
              чеков
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">«Деньги на полу» в зале</div>
            <div className="demo-kpi-value">
              +{formatRub(aggregate.moneyOnFloorRub)}
            </div>
            <div className="demo-kpi-sub is-warn">
              Резерв допродаж при выходе отстающих на медиану слота
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">Расхождение сверки с iiko</div>
            <div className="demo-kpi-value" style={{ color: '#2f5e4e' }}>
              {aggregate.totalReconciledDiff.toFixed(2)} ₽ ✓
            </div>
            <div className="demo-kpi-sub is-good">
              0.00 ₽ — норма: итог скрипта сошёлся с кассой 1-в-1
            </div>
          </div>
        </div>

        <section className="demo-panel-section">
          <div className="demo-section-head">
            <h4>
              Факторный мост выручки: кто именно дал{' '}
              {formatRub(aggregate.revDeltaVsPrev, true)}
            </h4>
            <span className="demo-section-hint">
              Нажмите на фактор, чтобы увидеть причину по точкам
            </span>
          </div>

          <div
            className="waterfall-grid"
            role="group"
            aria-label="Факторы изменения выручки"
          >
            {revFactorsMeta.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={activeRevFactor === f.key}
                className={`waterfall-btn ${
                  activeRevFactor === f.key ? 'is-active' : ''
                }`}
                onClick={() => setActiveRevFactor(f.key)}
              >
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  {f.label}
                </span>
                <span
                  className={`wf-amount ${
                    f.value >= 0 ? 'is-plus' : 'is-minus'
                  }`}
                >
                  {formatRub(f.value, true)}
                </span>
              </button>
            ))}
          </div>

          <div className="wf-detail-box">
            <strong>Расшифровка выбранного фактора по точкам:</strong>
            <ul className="list-clean" style={{ marginTop: '6px' }}>
              {selectedVenues.map((v) => {
                const val =
                  activeRevFactor === 'traffic'
                    ? v.revenueWaterfall.trafficDeltaRub
                    : activeRevFactor === 'depth'
                      ? v.revenueWaterfall.depthDeltaRub
                      : activeRevFactor === 'price'
                        ? v.revenueWaterfall.priceDeltaRub
                        : v.revenueWaterfall.discountDeltaRub
                return (
                  <li key={v.id}>
                    <strong>
                      {v.name} ({formatRub(val, true)}):
                    </strong>{' '}
                    {v.revenueWaterfall.notes[activeRevFactor]}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section className="demo-panel-section">
          <div className="demo-section-head">
            <h4>Честный рейтинг зала (нормализован по слотам смен)</h4>
            <div
              className="filter-bar"
              style={{ marginBottom: 0 }}
              role="group"
              aria-label="Фильтр по рабочим слотам персонала"
            >
              {(
                [
                  { id: 'all', label: 'Все слоты' },
                  { id: 'lunch', label: 'Будни обед 11–17' },
                  { id: 'prime', label: 'Вечер / Выходные' }
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={slotFilter === s.id}
                  className={`filter-chip ${slotFilter === s.id ? 'is-active' : ''}`}
                  onClick={() => setSlotFilter(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {aggregate.filteredStaff.length === 0 ? (
            <div className="wf-detail-box">
              Для выбранной точки в этом слоте смен в демо-таблице нет записей.{' '}
              <button
                type="button"
                className="btn btn-sm"
                style={{ marginLeft: '8px' }}
                onClick={() => setSlotFilter('all')}
              >
                Показать все слоты
              </button>
            </div>
          ) : (
            <div className="drill-list">
              {aggregate.filteredStaff.map((row) => (
                <details key={row.id} className="drill-row">
                  <summary className="drill-summary">
                    <span>
                      <strong>{row.code}</strong> ·{' '}
                      <span style={{ color: 'var(--ink-muted)' }}>
                        {row.venueName}
                      </span>
                    </span>
                    <span
                      className={`badge ${
                        row.missedRevenueRub === 0
                          ? 'badge-base'
                          : 'badge-advanced'
                      }`}
                    >
                      {row.missedRevenueRub === 0
                        ? 'Эталон слота'
                        : `Резерв +${formatRub(row.missedRevenueRub)}/мес`}
                    </span>
                    <span style={{ color: 'var(--ink-secondary)' }}>
                      Чек {formatRub(row.avgCheck)} · Напитки{' '}
                      <strong>{row.drinksPct}%</strong> (медиана{' '}
                      {row.slotMedianDrinksPct}%) · Десерты {row.dessertsPct}%
                    </span>
                    <span className="drill-chevron" aria-hidden="true">
                      ▸
                    </span>
                  </summary>
                  <div className="drill-body">
                    <div>
                      <strong>Диагноз:</strong> {row.coachingInsight}
                    </div>
                    <div>
                      <strong>Точечный фокус для управляющего:</strong>{' '}
                      {row.recommendedFocus}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          )}
        </section>

        <div className="grid-2">
          <section className="demo-panel-section" style={{ marginBottom: 0 }}>
            <div className="demo-section-head">
              <h4>
                {selectedVenueId === 'all'
                  ? 'Тепловая карта «День × Слот» (загрузка % и оборот стола)'
                  : 'Тепловая карта «День × Слот» (ориентир по всей сети · 4 точки)'}
              </h4>
              <span className="demo-section-hint">Нажмите на ячейку</span>
            </div>

            <div className="heatmap-table-wrap">
              <div className="heatmap-grid">
                <div className="heatmap-head" />
                {HEATMAP_SLOTS.map((sl) => (
                  <div key={sl} className="heatmap-head">
                    {sl}
                  </div>
                ))}
                {HEATMAP_DAYS.map((day) => (
                  <div key={day} style={{ display: 'contents' }}>
                    <div className="heatmap-day">{day}</div>
                    {HEATMAP_SLOTS.map((slot) => {
                      const cell = HEATMAP_CELLS.find(
                        (c) => c.day === day && c.slot === slot
                      )
                      if (!cell) return null
                      const key = `${day}-${slot}`
                      const isSelected = selectedHeatKey === key
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`${day} ${slot}: загрузка ${cell.loadPct}%, ${cell.avgChecks} чеков, оборот стола ${cell.avgTableTurnMin} минут`}
                          className={`heatmap-cell tone-${cell.tag} ${
                            isSelected ? 'is-selected' : ''
                          }`}
                          onClick={() => setSelectedHeatKey(key)}
                        >
                          <strong>{cell.loadPct}%</strong>
                          <span style={{ fontSize: '0.74rem' }}>
                            {cell.avgChecks} чек. · {cell.avgTableTurnMin}м
                          </span>
                        </button>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="wf-detail-box">
              <strong>
                {selectedHeatCell.day} · {selectedHeatCell.slot}:
              </strong>{' '}
              {selectedHeatCell.insight}
            </div>
          </section>

          <section className="demo-panel-section" style={{ marginBottom: 0 }}>
            <div className="demo-section-head">
              <h4>Потребительская корзина и потери стоп-листа</h4>
              <span className="demo-section-hint">Раскройте якорные блюда</span>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <strong
                style={{
                  fontSize: '0.86rem',
                  display: 'block',
                  marginBottom: '6px'
                }}
              >
                Топ-связки (Market Basket Lift):
              </strong>
              <div className="drill-list">
                {aggregate.basketPairs.map((pair) => (
                  <details key={pair.id} className="drill-row">
                    <summary className="drill-summary">
                      <strong>
                        {pair.itemA} + {pair.itemB}
                      </strong>
                      <span className="badge badge-base">
                        Lift ×{pair.lift.toFixed(1)}
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        В {pair.attachPct}% заказов · маржа пары{' '}
                        {formatRub(pair.marginPerPairRub)}
                      </span>
                      <span className="drill-chevron" aria-hidden="true">
                        ▸
                      </span>
                    </summary>
                    <div
                      className="drill-body"
                      style={{ gridTemplateColumns: '1fr' }}
                    >
                      <div>
                        <strong>Что внедрить залу:</strong> {pair.action}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div>
              <strong
                style={{
                  fontSize: '0.86rem',
                  display: 'block',
                  marginBottom: '6px'
                }}
              >
                Цена «внезапного» стоп-листа по якорям:
              </strong>
              <div className="drill-list">
                {aggregate.anchorStops.map((stop) => (
                  <details key={stop.dish} className="drill-row">
                    <summary className="drill-summary">
                      <span>
                        <strong>{stop.dish}</strong> ({stop.venueName})
                      </span>
                      <span className="badge badge-advanced">
                        −{formatRub(stop.monthlyLossRub)}/мес
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        Простой {stop.stopHoursPerMonth} ч · чек{' '}
                        {formatRub(stop.checkDropRub)}
                      </span>
                      <span className="drill-chevron" aria-hidden="true">
                        ▸
                      </span>
                    </summary>
                    <div
                      className="drill-body"
                      style={{ gridTemplateColumns: '1fr' }}
                    >
                      <div>
                        <strong>Решение:</strong> {stop.mitigation}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <div
        id="demo-panel-kitchen"
        role="tabpanel"
        aria-labelledby="demo-tab-kitchen"
        tabIndex={0}
        hidden={activeTab !== 'kitchen'}
      >
        <div className="demo-kpi-grid">
          <div className="demo-kpi">
            <div className="demo-kpi-label">Фудкост (факт vs норма)</div>
            <div className="demo-kpi-value">
              {aggregate.weightedFoodCost.toFixed(1)}%
            </div>
            <div
              className={`demo-kpi-sub ${
                aggregate.weightedFoodCost <= aggregate.weightedNormFoodCost
                  ? 'is-good'
                  : 'is-warn'
              }`}
            >
              Целевой норматив: {aggregate.weightedNormFoodCost.toFixed(1)}%
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">Отклонение от нормы (₽)</div>
            <div className="demo-kpi-value">
              {formatRub(aggregate.totalOverrun, true)}
            </div>
            <div
              className={`demo-kpi-sub ${
                aggregate.totalOverrun <= 0 ? 'is-good' : 'is-warn'
              }`}
            >
              Факторная раскладка ниже = 100% от суммы
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">Симулятор цен на «лошадок»</div>
            <div className="demo-kpi-value">
              {formatRub(aggregate.simProfitDeltaRub, true)}/мес
            </div>
            <div
              className={`demo-kpi-sub ${
                aggregate.simProfitDeltaRub >= 0 ? 'is-good' : 'is-warn'
              }`}
            >
              Новый фудкост: {aggregate.newFoodCostPct.toFixed(2)}% (
              {aggregate.simFoodCostDeltaPp >= 0 ? '+' : ''}
              {aggregate.simFoodCostDeltaPp.toFixed(2)} п.п.)
            </div>
          </div>

          <div className="demo-kpi">
            <div className="demo-kpi-label">Отклонение от 1С / iiko</div>
            <div className="demo-kpi-value" style={{ color: '#2f5e4e' }}>
              {aggregate.totalReconciledDiff.toFixed(2)} ₽ ✓
            </div>
            <div className="demo-kpi-sub is-good">
              0.00 ₽ — норма: накладные и OLAP сошлись без потерь
            </div>
          </div>
        </div>

        <section className="demo-panel-section">
          <div className="demo-section-head">
            <h4>
              Факторный Waterfall: кто реально съел маржу (
              {formatRub(aggregate.totalOverrun, true)})
            </h4>
            <span className="demo-section-hint">
              Нажмите на фактор — увидите виновные продукты по точкам
            </span>
          </div>

          <div
            className="waterfall-grid"
            role="group"
            aria-label="Факторы изменения фудкоста"
          >
            {fcFactorsMeta.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={activeFcFactor === f.key}
                className={`waterfall-btn ${
                  activeFcFactor === f.key ? 'is-active' : ''
                }`}
                onClick={() => setActiveFcFactor(f.key)}
              >
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                  {f.label}
                </span>
                <span
                  className={`wf-amount ${
                    f.value <= 0 ? 'is-plus' : 'is-minus'
                  }`}
                >
                  {formatRub(f.value, true)}
                </span>
              </button>
            ))}
          </div>

          <div className="wf-detail-box">
            <strong>Расшифровка фактора (закупки vs кухня vs спрос):</strong>
            <ul className="list-clean" style={{ marginTop: '6px' }}>
              {selectedVenues.map((v) => {
                const val =
                  activeFcFactor === 'inflation'
                    ? v.foodCostWaterfall.inflationRub
                    : activeFcFactor === 'productMix'
                      ? v.foodCostWaterfall.productMixRub
                      : activeFcFactor === 'waste'
                        ? v.foodCostWaterfall.wasteRub
                        : v.foodCostWaterfall.inventoryGapRub
                return (
                  <li key={v.id}>
                    <strong>
                      {v.name} ({formatRub(val, true)}):
                    </strong>{' '}
                    {v.foodCostWaterfall.notes[activeFcFactor]}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section className="demo-panel-section">
          <div className="demo-section-head">
            <h4>Меню-инжиниринг (Касавана–Смит) и живой What-If симулятор цен</h4>
            <span className="demo-section-hint">
              Подвигайте ползунки для пересчёта маржи в рублях
            </span>
          </div>

          <div className="sim-panel">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                alignItems: 'center'
              }}
            >
              <strong>
                Сценарий: индексация «Лошадок» (
                {pluralizeDishes(aggregate.plowhorseCount)}) при удержании спроса{' '}
                {demandRetentionPct}%
              </strong>
              <span className="badge badge-base">
                Чистый код · реальная формула
              </span>
            </div>

            <div className="sim-sliders">
              <div className="sim-control">
                <label htmlFor="sim-price-lift">
                  <span>Рост цены на «лошадки»</span>
                  <span>+{priceLiftPct}%</span>
                </label>
                <input
                  id="sim-price-lift"
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={priceLiftPct}
                  onChange={(e) => setPriceLiftPct(Number(e.target.value))}
                />
              </div>

              <div className="sim-control">
                <label htmlFor="sim-demand-retention">
                  <span>Сохранение объёма продаж</span>
                  <span>{demandRetentionPct}%</span>
                </label>
                <input
                  id="sim-demand-retention"
                  type="range"
                  min={85}
                  max={100}
                  step={1}
                  value={demandRetentionPct}
                  onChange={(e) =>
                    setDemandRetentionPct(Number(e.target.value))
                  }
                />
              </div>
            </div>

            <div className="sim-result-strip">
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  Эффект на валовую прибыль
                </div>
                <strong
                  style={{
                    fontSize: '1.12rem',
                    color:
                      aggregate.simProfitDeltaRub >= 0 ? '#2f5e4e' : '#b44b27'
                  }}
                >
                  {formatRub(aggregate.simProfitDeltaRub, true)} / мес
                </strong>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  {selectedVenueId === 'all'
                    ? 'Сдвиг фудкоста сети'
                    : 'Сдвиг фудкоста точки'}
                </div>
                <strong style={{ fontSize: '1.12rem' }}>
                  {aggregate.simFoodCostDeltaPp >= 0 ? '+' : ''}
                  {aggregate.simFoodCostDeltaPp.toFixed(2)} п.п. (до{' '}
                  {aggregate.newFoodCostPct.toFixed(2)}%)
                </strong>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  Годовой эффект при сохранении темпа
                </div>
                <strong style={{ fontSize: '1.12rem' }}>
                  {formatRub(aggregate.simProfitDeltaRub * 12, true)}
                </strong>
              </div>
            </div>
          </div>

          <div className="filter-bar" role="group" aria-label="Квадрант меню">
            {(
              [
                { id: 'all', label: 'Все блюда' },
                { id: 'star', label: 'Звёзды' },
                { id: 'plowhorse', label: 'Лошадки' },
                { id: 'puzzle', label: 'Загадки' },
                { id: 'dog', label: 'Собаки' }
              ] as const
            ).map((q) => (
              <button
                key={q.id}
                type="button"
                aria-pressed={quadrantFilter === q.id}
                className={`filter-chip ${
                  quadrantFilter === q.id ? 'is-active' : ''
                }`}
                onClick={() => setQuadrantFilter(q.id)}
              >
                {q.label}
              </button>
            ))}
          </div>

          {aggregate.filteredDishes.length === 0 ? (
            <div className="wf-detail-box">
              Для выбранной точки нет позиций в этом квадранте.{' '}
              <button
                type="button"
                className="btn btn-sm"
                style={{ marginLeft: '8px' }}
                onClick={() => setQuadrantFilter('all')}
              >
                Показать все блюда
              </button>
            </div>
          ) : (
            <div className="drill-list">
              {aggregate.filteredDishes.map((dish) => {
                const qMeta = QUADRANT_META[dish.quadrant]
                return (
                  <details key={dish.id} className="drill-row">
                    <summary className="drill-summary">
                      <span>
                        <strong>{dish.name}</strong> ({dish.category})
                      </span>
                      <span className={`badge ${qMeta.badgeClass}`}>
                        {qMeta.label}
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        {dish.scopedUnits} порц. · цена {formatRub(dish.priceRub)}{' '}
                        · маржа {formatRub(dish.marginRub)} · ФК{' '}
                        {dish.foodCostPct}%
                      </span>
                      <span className="drill-chevron" aria-hidden="true">
                        ▸
                      </span>
                    </summary>
                    <div
                      className="drill-body"
                      style={{ gridTemplateColumns: '1fr' }}
                    >
                      <div>
                        <strong>Рекомендация:</strong> {dish.recommendation}
                      </div>
                    </div>
                  </details>
                )
              })}
            </div>
          )}
        </section>

        <div className="grid-2">
          <section className="demo-panel-section" style={{ marginBottom: 0 }}>
            <div className="demo-section-head">
              <h4>Сетевой арбитраж цен поставщиков</h4>
              <span className="demo-section-hint">Разброс в одной неделе</span>
            </div>

            {aggregate.arbitrageRows.length === 0 ? (
              <div className="wf-detail-box">
                По выбранной точке переплат относительно минимальной цены в сети
                не зафиксировано.
              </div>
            ) : (
              <div className="drill-list">
                {aggregate.arbitrageRows.map((row) => (
                  <details key={row.id} className="drill-row">
                    <summary className="drill-summary">
                      <strong>{row.sku}</strong>
                      <span className="badge badge-advanced">
                        +{row.spreadPct}% (+{formatRub(row.monthlyOverpayRub)}/мес)
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        {formatRub(row.bestPriceRub)} vs{' '}
                        <strong>{formatRub(row.overpayPriceRub)}</strong> (
                        {row.overpayVenue})
                      </span>
                      <span className="drill-chevron" aria-hidden="true">
                        ▸
                      </span>
                    </summary>
                    <div className="drill-body">
                      <div>
                        <strong>Эталон vs переплата:</strong> {row.bestVenue} у «
                        {row.bestSupplier}» по {formatRub(row.bestPriceRub)}{' '}
                        против «{row.overpaySupplier}» по{' '}
                        {formatRub(row.overpayPriceRub)}.
                      </div>
                      <div>
                        <strong>Причина:</strong> {row.rootCause}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </section>

          <section className="demo-panel-section" style={{ marginBottom: 0 }}>
            <div className="demo-section-head">
              <h4>Детектор «качелей» инвентаризации</h4>
              <span className="demo-section-hint">
                Отклонения прошлый → текущий
              </span>
            </div>

            {aggregate.swingRows.length === 0 ? (
              <div className="wf-detail-box">
                Критичных пересортиц и «качелей» по выбранной точке не выявлено.
              </div>
            ) : (
              <div className="drill-list">
                {aggregate.swingRows.map((row) => (
                  <details key={row.id} className="drill-row">
                    <summary className="drill-summary">
                      <span>
                        <strong>{row.sku}</strong> ({row.venueName})
                      </span>
                      <span className="badge badge-slate">
                        Оборот отклонений {formatRub(row.absSwingRub)}
                      </span>
                      <span style={{ color: 'var(--ink-secondary)' }}>
                        {row.prevMonthDiffKg > 0 ? '+' : ''}
                        {row.prevMonthDiffKg} кг →{' '}
                        {row.currMonthDiffKg > 0 ? '+' : ''}
                        {row.currMonthDiffKg} кг
                      </span>
                      <span className="drill-chevron" aria-hidden="true">
                        ▸
                      </span>
                    </summary>
                    <div
                      className="drill-body"
                      style={{ gridTemplateColumns: '1fr' }}
                    >
                      <div>
                        <strong>Диагноз агента:</strong> {row.diagnosis}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
