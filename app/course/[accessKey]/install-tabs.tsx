'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { INSTALL_PLATFORMS, type InstallPlatform } from '../_lib/data'

export function InstallTabs() {
  const [platformId, setPlatformId] = useState<InstallPlatform['id']>('macos')
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const active =
    INSTALL_PLATFORMS.find((item) => item.id === platformId) ??
    INSTALL_PLATFORMS[0]

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % INSTALL_PLATFORMS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (index - 1 + INSTALL_PLATFORMS.length) % INSTALL_PLATFORMS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = INSTALL_PLATFORMS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextPlatform = INSTALL_PLATFORMS[nextIndex]
      setPlatformId(nextPlatform.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div>
      <div
        className="filter-bar"
        role="tablist"
        aria-label="Выбор операционной системы"
      >
        {INSTALL_PLATFORMS.map((platform, index) => {
          const isActive = platform.id === active.id
          return (
            <button
              key={platform.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={`install-tab-${platform.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`install-panel-${platform.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`filter-chip ${isActive ? 'is-active' : ''}`}
              onClick={() => setPlatformId(platform.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {platform.label}
            </button>
          )
        })}
      </div>

      <div
        id={`install-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`install-tab-${active.id}`}
        className="card"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '10px'
          }}
        >
          <h3 style={{ margin: 0 }}>Пошаговый старт на {active.label}</h3>
          <span className="badge badge-base">Чеклист до первого урока</span>
        </div>
        <p>{active.summary}</p>
        <ol className="list-clean" style={{ marginBottom: '16px' }}>
          {active.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="callout callout-sage">
          <strong>Важные проверки:</strong>
          <ul className="list-clean">
            {active.checkpoints.map((cp) => (
              <li key={cp}>{cp}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
