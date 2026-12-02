'use client'

import { useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { DEMO_VENUES, type DemoVenue } from '../_lib/demo-data'

type DashboardTabId = 'hall' | 'kitchen'

const DASHBOARD_TABS: { id: DashboardTabId; label: string }[] = [
  { id: 'hall', label: 'Дашборд 1 · Зал (управляющие)' },
  { id: 'kitchen', label: 'Дашборд 2 · Кухня и закупки (финансы и шеф)' }
]

function formatRub(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(Math.round(value))} ₽`
}

export function DemoDashboards() {
  const [selectedVenueId, setSelectedVenueId] = useState<string>('all')
  const [activeTab, setActiveTab] = useState<DashboardTabId>('hall')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const selectedVenues: DemoVenue[] = useMemo(() => {
    if (selectedVenueId === 'all') {
      return DEMO_VENUES
    }
    const found = DEMO_VENUES.find((v) => v.id === selectedVenueId)
    return found ? [found] : DEMO_VENUES
  }, [selectedVenueId])

  const aggregate = useMemo(() => {
    const totalRevenue = selectedVenues.reduce((s, v) => s + v.revenue, 0)
    const totalPlan = selectedVenues.reduce((s, v) => s + v.plan, 0)
    const totalOrders = selectedVenues.reduce((s, v) => s + v.orders, 0)
    const avgCheck = totalOrders > 0 ? totalRevenue / totalOrders : 0
    const planPct = totalPlan > 0 ? (totalRevenue / totalPlan) * 100 : 0

    const totalReviews = selectedVenues.reduce((s, v) => s + v.reviewsTotal, 0)
    const weightedReviewScore =
      totalReviews > 0
        ? selectedVenues.reduce((s, v) => s + v.reviewScore * v.reviewsTotal, 0) /
          totalReviews
        : 0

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
    const weightedWaste =
      totalRevenue > 0
        ? selectedVenues.reduce((s, v) => s + v.wastePct * v.revenue, 0) /
          totalRevenue
        : 0
    const totalOverrun = selectedVenues.reduce((s, v) => s + v.overrunRub, 0)
    const totalReconciledDiff = selectedVenues.reduce(
      (s, v) => s + v.reconciledDiffRub,
      0
    )

    const allSpikes = selectedVenues
      .flatMap((v) => v.priceSpikes.map((sp) => ({ ...sp, venueName: v.name })))
      .sort((a, b) => b.monthlyImpactRub - a.monthlyImpactRub)
      .slice(0, 5)

    const actions =
      selectedVenues.length > 1
        ? selectedVenues.map((v) => ({
            venue: v.name,
            action: v.hallActions[0]
          }))
        : selectedVenues[0].hallActions.map((act) => ({
            venue: selectedVenues[0].name,
            action: act
          }))

    const themes =
      selectedVenues.length === 1
        ? selectedVenues[0].topReviewThemes
        : [
            { theme: 'Качество блюд и кофе', sharePct: 86, positive: true },
            { theme: 'Скорость отдачи в пиковые часы', sharePct: 31, positive: false },
            { theme: 'Стоп-лист вечером (ПТ–ВС)', sharePct: 24, positive: false }
          ]

    return {
      totalRevenue,
      totalPlan,
      totalOrders,
      avgCheck,
      planPct,
      totalReviews,
      weightedReviewScore,
      weightedFoodCost,
      weightedNormFoodCost,
      weightedWaste,
      totalOverrun,
      totalReconciledDiff,
      allSpikes,
      actions,
      themes
    }
  }, [selectedVenues])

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

  return (
    <div className="demo-frame">
      <div className="demo-topbar">
        <div>
          <span className="badge badge-advanced" style={{ marginBottom: '6px' }}>
            ДЕМО-ДАННЫЕ · Вымышленная сеть из 4 точек
          </span>
          <h3 style={{ margin: 0, fontSize: '1.15rem' }}>
            Интерактивный макет отчётности по итогам воркшопа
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
              className={`filter-chip ${selectedVenueId === venue.id ? 'is-active' : ''}`}
              onClick={() => setSelectedVenueId(venue.id)}
            >
              {venue.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="demo-tab-row"
        role="tablist"
        aria-label="Выбор дашборда"
      >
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

      {activeTab === 'hall' ? (
        <div
          id="demo-panel-hall"
          role="tabpanel"
          aria-labelledby="demo-tab-hall"
          tabIndex={0}
        >
          <div className="demo-kpi-grid">
            <div className="demo-kpi">
              <div className="demo-kpi-label">Выручка за период</div>
              <div className="demo-kpi-value">
                {formatRub(aggregate.totalRevenue)}
              </div>
              <div
                className={`demo-kpi-sub ${
                  aggregate.planPct >= 100 ? 'is-good' : 'is-warn'
                }`}
              >
                {aggregate.planPct.toFixed(1)}% к плану ({formatRub(aggregate.totalPlan)})
              </div>
            </div>

            <div className="demo-kpi">
              <div className="demo-kpi-label">Средний чек</div>
              <div className="demo-kpi-value">{formatRub(aggregate.avgCheck)}</div>
              <div className="demo-kpi-sub">
                Всего чеков: {new Intl.NumberFormat('ru-RU').format(aggregate.totalOrders)}
              </div>
            </div>

            <div className="demo-kpi">
              <div className="demo-kpi-label">Рейтинг по отзывам</div>
              <div className="demo-kpi-value">
                {aggregate.weightedReviewScore.toFixed(2)} / 5
              </div>
              <div className="demo-kpi-sub">
                Разобрано агентом: {aggregate.totalReviews} отзывов
              </div>
            </div>

            <div className="demo-kpi">
              <div className="demo-kpi-label">Сверка кассовой выгрузки</div>
              <div className="demo-kpi-value">
                {aggregate.totalReconciledDiff.toFixed(2)} ₽
              </div>
              <div className="demo-kpi-sub is-good">
                Расхождение с итогами Z-отчётов
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: '16px' }}>
            <div className="card">
              <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>
                Выполнение плана выручки по точкам
              </h4>
              {selectedVenues.map((venue) => {
                const pct = (venue.revenue / venue.plan) * 100
                const barWidth = Math.min(100, pct)
                return (
                  <div key={venue.id} className="bar-row">
                    <div className="bar-label-line">
                      <span>
                        <strong>{venue.name}</strong> ·{' '}
                        <span style={{ color: 'var(--ink-muted)' }}>
                          {venue.peakNote}
                        </span>
                      </span>
                      <strong>
                        {pct.toFixed(1)}% ({formatRub(venue.revenue)})
                      </strong>
                    </div>
                    <div className="bar-track">
                      <div
                        className={`bar-fill ${pct < 97 ? 'is-warn' : ''}`}
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="card">
              <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>
                Смысловой разбор отзывов гостей (NLP-кластеризация)
              </h4>
              {aggregate.themes.map((item) => (
                <div key={item.theme} className="bar-row">
                  <div className="bar-label-line">
                    <span>{item.theme}</span>
                    <span
                      className={`badge ${
                        item.positive ? 'badge-base' : 'badge-advanced'
                      }`}
                    >
                      {item.positive ? 'Сильная сторона' : 'Зона внимания'} ·{' '}
                      {item.sharePct}%
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${item.positive ? '' : 'is-warn'}`}
                      style={{ width: `${item.sharePct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="callout callout-sage">
            <strong>Фокус управляющего на следующую неделю (топ-действия):</strong>
            <ul className="list-clean">
              {aggregate.actions.slice(0, 4).map((entry) => (
                <li key={`${entry.venue}-${entry.action}`}>
                  <strong>{entry.venue}:</strong> {entry.action}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div
          id="demo-panel-kitchen"
          role="tabpanel"
          aria-labelledby="demo-tab-kitchen"
          tabIndex={0}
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
                {aggregate.totalOverrun > 0 ? '+' : ''}
                {formatRub(aggregate.totalOverrun)}
              </div>
              <div
                className={`demo-kpi-sub ${
                  aggregate.totalOverrun <= 0 ? 'is-good' : 'is-warn'
                }`}
              >
                {aggregate.totalOverrun > 0
                  ? 'Перерасход по сырью за период'
                  : 'В пределах норматива'}
              </div>
            </div>

            <div className="demo-kpi">
              <div className="demo-kpi-label">Списания (% от оборота)</div>
              <div className="demo-kpi-value">
                {aggregate.weightedWaste.toFixed(2)}%
              </div>
              <div className="demo-kpi-sub">
                Целевой коридор по сети: до 2.20%
              </div>
            </div>

            <div className="demo-kpi">
              <div className="demo-kpi-label">Контроль точности расчёта</div>
              <div className="demo-kpi-value">
                {aggregate.totalReconciledDiff.toFixed(2)} ₽
              </div>
              <div className="demo-kpi-sub is-good">
                Сверка Python-скриптом с исходным реестром
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '16px' }}>
            <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>
              Фактический фудкост % vs норматив по точкам
            </h4>
            {selectedVenues.map((venue) => {
              const over = venue.foodCostPct > venue.foodCostNormPct
              return (
                <div key={venue.id} className="bar-row">
                  <div className="bar-label-line">
                    <span>
                      <strong>{venue.name}</strong> (норма{' '}
                      {venue.foodCostNormPct.toFixed(1)}%, списания{' '}
                      {venue.wastePct.toFixed(1)}%)
                    </span>
                    <strong style={{ color: over ? '#b44b27' : '#2f5e4e' }}>
                      {venue.foodCostPct.toFixed(1)}% ({venue.overrunRub > 0 ? '+' : ''}
                      {formatRub(venue.overrunRub)})
                    </strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${over ? 'is-warn' : ''}`}
                      style={{ width: `${Math.min(100, venue.foodCostPct * 2.4)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="table-wrap" style={{ marginBottom: '16px' }}>
            <table className="course-table">
              <thead>
                <tr>
                  <th>Позиция закупки</th>
                  <th>Точка</th>
                  <th>Поставщик</th>
                  <th>Было → Стало</th>
                  <th>Рост %</th>
                  <th>Влияние на месяц</th>
                </tr>
              </thead>
              <tbody>
                {aggregate.allSpikes.map((spike) => (
                  <tr key={`${spike.venueName}-${spike.item}`}>
                    <td>
                      <strong>{spike.item}</strong>
                    </td>
                    <td>{spike.venueName}</td>
                    <td>{spike.supplier}</td>
                    <td>
                      {spike.oldPrice} → <strong>{spike.newPrice}</strong>
                    </td>
                    <td>
                      <span className="badge badge-advanced">
                        +{spike.deltaPct.toFixed(1)}%
                      </span>
                    </td>
                    <td>
                      <strong>+{formatRub(spike.monthlyImpactRub)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="callout">
            <strong>Почему цифры сходятся до копейки (гибридный принцип):</strong>{' '}
            нейросеть на воркшопе НЕ считает суммы и накладные «в уме». Она
            согласовывает правила группировки, генерирует чистый Python-скрипт,
            скрипт пересчитывает 100% строк выгрузок с проверкой контрольных
            сумм (<code>0.00 ₽</code> расхождения), и только после этого модель
            подсвечивает скачки цен и выводы для шефа и финотдела.
          </div>
        </div>
      )}
    </div>
  )
}
