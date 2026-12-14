'use client'

import type { ReactNode } from 'react'
import { useGlossary } from './GlossaryContext'

interface TermProps {
  id: string
  children: ReactNode
}

export function Term({ id, children }: TermProps) {
  const { activeId, openTerm, scheduleClose } = useGlossary()
  const isOpen = activeId === id

  return (
    <button
      type="button"
      className="ev-term"
      aria-expanded={isOpen}
      onMouseEnter={(e) => {
        if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
          openTerm(id, e.currentTarget, false)
        }
      }}
      onMouseLeave={() => {
        if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
          scheduleClose()
        }
      }}
      onFocus={(e) => openTerm(id, e.currentTarget, false)}
      onBlur={(e) => {
        const next = e.relatedTarget as HTMLElement | null
        if (next?.closest('.ev-popover')) return
        scheduleClose()
      }}
      onClick={(e) => {
        e.stopPropagation()
        openTerm(id, e.currentTarget, true)
      }}
    >
      {children}
    </button>
  )
}
