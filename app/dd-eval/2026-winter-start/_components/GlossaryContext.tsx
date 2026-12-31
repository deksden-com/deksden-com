'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { getGlossaryEntry } from '../_lib/glossary-en'
import { useEvalLocale } from './EvalLocaleContext'

interface PopoverState {
  id: string
  rect: { left: number; top: number; bottom: number; width: number }
  pinned: boolean
}

interface GlossaryContextValue {
  activeId: string | null
  openTerm: (id: string, el: HTMLElement, pinned: boolean) => void
  scheduleClose: () => void
  cancelClose: () => void
  closeImmediate: () => void
}

const GlossaryContext = createContext<GlossaryContextValue | null>(null)

export function GlossaryProvider({ children }: { children: ReactNode }) {
  const { locale, isEn } = useEvalLocale()
  const [popover, setPopover] = useState<PopoverState | null>(null)
  const [coords, setCoords] = useState<{ left: number; top: number; width: number }>({
    left: 12,
    top: 12,
    width: 320,
  })
  const popoverRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const scrollYOnOpenRef = useRef<number>(0)

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closeImmediate = useCallback(() => {
    cancelClose()
    setPopover(null)
  }, [cancelClose])

  const openTerm = useCallback(
    (id: string, el: HTMLElement, pinned: boolean) => {
      cancelClose()
      const entry = getGlossaryEntry(id, locale)
      if (!entry) return
      const r = el.getBoundingClientRect()
      scrollYOnOpenRef.current = window.scrollY
      setPopover((prev) => {
        if (pinned && prev?.pinned && prev.id === id) {
          return null
        }
        return {
          id,
          rect: { left: r.left, top: r.top, bottom: r.bottom, width: r.width },
          pinned,
        }
      })
    },
    [cancelClose, locale]
  )

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimerRef.current = window.setTimeout(() => {
      setPopover((prev) => (prev && !prev.pinned ? null : prev))
    }, 130)
  }, [cancelClose])

  const activeEntry = popover ? getGlossaryEntry(popover.id, locale) ?? null : null

  useLayoutEffect(() => {
    if (!popover || !activeEntry || typeof window === 'undefined') return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const boxW = Math.min(340, vw - 24)
    const measuredH = popoverRef.current?.offsetHeight ?? 200
    let left = popover.rect.left + popover.rect.width / 2 - boxW / 2
    left = Math.max(12, Math.min(vw - boxW - 12, left))
    const showAbove =
      popover.rect.bottom + measuredH + 14 > vh && popover.rect.top > measuredH + 20
    const rawTop = showAbove ? popover.rect.top - measuredH - 8 : popover.rect.bottom + 8
    const top = Math.max(12, Math.min(vh - measuredH - 12, rawTop))
    setCoords({ left, top, width: boxW })
  }, [popover, activeEntry, locale])

  useEffect(() => {
    if (!popover) return
    const onDocDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('.ev-term') || target?.closest('.ev-popover')) return
      setPopover(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopover(null)
    }
    const onScroll = (e: Event) => {
      const target = e.target as HTMLElement | Document | null
      if (target instanceof HTMLElement && target.closest('.ev-popover')) return
      if (Math.abs(window.scrollY - scrollYOnOpenRef.current) > 16 || e.target !== document) {
        setPopover(null)
      }
    }
    document.addEventListener('mousedown', onDocDown)
    document.addEventListener('touchstart', onDocDown, { passive: true })
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => {
      document.removeEventListener('mousedown', onDocDown)
      document.removeEventListener('touchstart', onDocDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [popover])

  useEffect(() => () => cancelClose(), [cancelClose])

  return (
    <GlossaryContext.Provider
      value={{
        activeId: activeEntry?.id ?? null,
        openTerm,
        scheduleClose,
        cancelClose,
        closeImmediate,
      }}
    >
      {children}
      {popover && activeEntry && (
        <div
          ref={popoverRef}
          className="ev-popover"
          role="dialog"
          aria-label={activeEntry.term}
          style={{ left: coords.left, top: coords.top, width: coords.width }}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="ev-popover-head">
            <span className="ev-popover-title">{activeEntry.term}</span>
            <button
              type="button"
              className="ev-pill ev-pill-compact"
              onClick={closeImmediate}
              aria-label={isEn ? 'Close definition' : 'Закрыть определение'}
              style={{ minHeight: 22, padding: '0 6px', fontSize: 11 }}
            >
              ✕
            </button>
          </div>
          <div className="ev-popover-short">{activeEntry.short}</div>
          <div>{activeEntry.definition}</div>
        </div>
      )}
    </GlossaryContext.Provider>
  )
}

export function useGlossary() {
  const ctx = useContext(GlossaryContext)
  if (!ctx) {
    throw new Error('useGlossary must be used inside GlossaryProvider')
  }
  return ctx
}
