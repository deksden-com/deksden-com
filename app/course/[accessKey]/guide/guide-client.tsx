'use client'

import { useState } from 'react'
import { CONCEPTS, type ConceptLevel } from '../../_lib/data'

type FilterValue = 'all' | ConceptLevel

export function GuideClient() {
  const [filter, setFilter] = useState<FilterValue>('all')

  const filtered =
    filter === 'all'
      ? CONCEPTS
      : CONCEPTS.filter((item) => item.level === filter)

  return (
    <div>
      <div className="filter-bar" role="group" aria-label="Фильтр уровня понятий">
        <button
          type="button"
          aria-pressed={filter === 'all'}
          className={`filter-chip ${filter === 'all' ? 'is-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Все термины ({CONCEPTS.length})
        </button>
        <button
          type="button"
          aria-pressed={filter === 'base'}
          className={`filter-chip ${filter === 'base' ? 'is-active' : ''}`}
          onClick={() => setFilter('base')}
        >
          Базовый уровень ({CONCEPTS.filter((c) => c.level === 'base').length})
        </button>
        <button
          type="button"
          aria-pressed={filter === 'advanced'}
          className={`filter-chip ${filter === 'advanced' ? 'is-active' : ''}`}
          onClick={() => setFilter('advanced')}
        >
          Продвинутый уровень ({CONCEPTS.filter((c) => c.level === 'advanced').length})
        </button>
      </div>

      <div className="grid-2">
        {filtered.map((concept) => (
          <article key={concept.id} className="card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px',
                flexWrap: 'wrap'
              }}
            >
              <span
                className={`badge ${
                  concept.level === 'base' ? 'badge-base' : 'badge-advanced'
                }`}
              >
                {concept.level === 'base' ? 'База' : 'Продвинутый уровень'}
              </span>
              <span className="badge badge-neutral">{concept.category}</span>
            </div>

            <h3>{concept.title}</h3>
            <p
              style={{
                fontStyle: 'italic',
                color: 'var(--ink-primary)',
                marginBottom: '10px'
              }}
            >
              Аналогия: {concept.metaphor}
            </p>
            <p>{concept.definition}</p>

            <div className="card-sand" style={{ padding: '12px 14px', marginTop: '12px', fontSize: '0.88rem' }}>
              <div style={{ marginBottom: '6px' }}>
                <strong>Когда применять:</strong> {concept.whenToUse}
              </div>
              <div>
                <strong>Типичная ошибка:</strong> {concept.avoidMistake}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
