'use client'

import { useMemo, useState } from 'react'
import { CopyButton } from '../../_components/copy-button'
import { PROMPT_ITEMS, type PromptItem } from '../../_lib/data'

type ModeFilter = 'ALL' | PromptItem['mode']

export function PromptsClient() {
  const categories = useMemo(
    () => [
      'Все категории',
      ...Array.from(new Set(PROMPT_ITEMS.map((p) => p.category)))
    ],
    []
  )
  const [selectedCategory, setSelectedCategory] = useState<string>('Все категории')
  const [selectedMode, setSelectedMode] = useState<ModeFilter>('ALL')

  const filtered = PROMPT_ITEMS.filter((item) => {
    const matchCategory =
      selectedCategory === 'Все категории' || item.category === selectedCategory
    const matchMode = selectedMode === 'ALL' || item.mode === selectedMode
    return matchCategory && matchMode
  })

  function resetFilters() {
    setSelectedCategory('Все категории')
    setSelectedMode('ALL')
  }

  return (
    <div>
      <div className="filter-bar" role="group" aria-label="Фильтр по категориям">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              className={`filter-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="filter-bar" role="group" aria-label="Фильтр по режиму">
        {(['ALL', 'Ask', 'Plan', 'Agent'] as const).map((mode) => {
          const isActive = selectedMode === mode
          return (
            <button
              key={mode}
              type="button"
              aria-pressed={isActive}
              className={`filter-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => setSelectedMode(mode)}
            >
              {mode === 'ALL' ? 'Все режимы' : `Режим ${mode}`}
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '32px 24px' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
            Промпты с таким сочетанием фильтров не найдены
          </h2>
          <p style={{ margin: '0 0 16px', color: 'var(--ink-secondary)' }}>
            В категории «{selectedCategory}» нет шаблонов для режима{' '}
            <code>{selectedMode}</code>. Сбросьте фильтры, чтобы снова увидеть
            все 12 промптов.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={resetFilters}
          >
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((item) => (
            <article key={item.id} className="prompt-card">
              <div className="prompt-header">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '6px',
                      flexWrap: 'wrap',
                      marginBottom: '6px'
                    }}
                  >
                    <span
                      className={`badge ${
                        item.mode === 'Agent'
                          ? 'badge-advanced'
                          : item.mode === 'Plan'
                            ? 'badge-base'
                            : 'badge-slate'
                      }`}
                    >
                      Режим {item.mode}
                    </span>
                    <span className="badge badge-neutral">{item.category}</span>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '1.1rem' }}>{item.title}</h2>
                </div>
                <CopyButton text={item.promptText} label="Копировать" />
              </div>

              <p
                style={{
                  margin: 0,
                  color: 'var(--ink-secondary)',
                  fontSize: '0.9rem'
                }}
              >
                {item.scenario}
              </p>
              <pre className="prompt-pre">{item.promptText}</pre>
              <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                <strong>Ожидаемый результат:</strong> {item.expectedOutput}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
