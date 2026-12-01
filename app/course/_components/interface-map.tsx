'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { INTERFACE_ZONES, type InterfaceZone } from '../_lib/data'

function pluralizeElements(count: number): string {
  const mod100 = count % 100
  const mod10 = count % 10
  if (mod100 >= 11 && mod100 <= 14) {
    return `${count} ключевых элементов`
  }
  if (mod10 === 1) {
    return `${count} ключевой элемент`
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return `${count} ключевых элемента`
  }
  return `${count} ключевых элементов`
}

export function InterfaceMap() {
  const [activeId, setActiveId] = useState<InterfaceZone['id']>('center')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeZone =
    INTERFACE_ZONES.find((zone) => zone.id === activeId) ?? INTERFACE_ZONES[1]

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % INTERFACE_ZONES.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + INTERFACE_ZONES.length) % INTERFACE_ZONES.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = INTERFACE_ZONES.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextZone = INTERFACE_ZONES[nextIndex]
      setActiveId(nextZone.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div className="interface-map">
      <div
        className="interface-grid"
        role="tablist"
        aria-label="Три зоны интерфейса"
      >
        {INTERFACE_ZONES.map((zone, index) => {
          const isActive = zone.id === activeZone.id
          return (
            <button
              key={zone.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={`interface-tab-${zone.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`interface-panel-${zone.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`interface-zone-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveId(zone.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="badge badge-neutral">{zone.shortTitle}</span>
              <strong>{zone.title}</strong>
              <span style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {pluralizeElements(zone.controls.length)}
              </span>
            </button>
          )
        })}
      </div>

      <div
        id={`interface-panel-${activeZone.id}`}
        role="tabpanel"
        aria-labelledby={`interface-tab-${activeZone.id}`}
        className="interface-detail"
      >
        <h2 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>
          {activeZone.title}
        </h2>
        <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)' }}>
          {activeZone.subtitle}
        </p>
        <div className="grid-2">
          {activeZone.controls.map((control) => (
            <div key={control.name} className="card" style={{ padding: '16px' }}>
              <strong style={{ display: 'block', marginBottom: '6px' }}>
                {control.name}
              </strong>
              <p style={{ fontSize: '0.9rem' }}>{control.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
