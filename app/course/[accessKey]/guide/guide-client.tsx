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
          Все ({CONCEPTS.length})
        </button>
        <button
          type="button"
          aria-pressed={filter === 'base'}
          className={`filter-chip ${filter === 'base' ? 'is-active' : ''}`}
          onClick={() => setFilter('base')}
        >
          База ({CONCEPTS.filter((c) => c.level === 'base').length})
        </button>
        <button
          type="button"
          aria-pressed={filter === 'advanced'}
          className={`filter-chip ${filter === 'advanced' ? 'is-active' : ''}`}
          onClick={() => setFilter('advanced')}
        >
          Продвинутый ({CONCEPTS.filter((c) => c.level === 'advanced').length})
        </button>
      </div>

      <div className="concept-list">
        {filtered.map((concept) => (
          <details key={concept.id} className="concept-row">
            <summary className="concept-summary">
              <span
                className={`badge ${
                  concept.level === 'base' ? 'badge-base' : 'badge-advanced'
                }`}
              >
                {concept.level === 'base' ? 'База' : 'Продвинутый'}
              </span>
              <strong>{concept.title}</strong>
              <span className="concept-short">{concept.shortRule}</span>
              <span className="concept-chevron" aria-hidden="true">
                ▸
              </span>
            </summary>
            <div className="concept-body">
              <div>
                <strong>Когда применять:</strong> {concept.whenToUse}
              </div>
              <div>
                <strong>Чего избегать:</strong> {concept.avoidMistake}
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
