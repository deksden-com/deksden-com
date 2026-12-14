'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export interface TooltipState {
  x: number
  y: number
  title: string
  lines: string[]
}

export function HoverTooltip({
  tip,
  onClose,
}: {
  tip: TooltipState | null
  onClose: () => void
}) {
  const tipRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState<{ left: number; top: number; width: number }>({
    left: 12,
    top: 12,
    width: 300,
  })

  useLayoutEffect(() => {
    if (!tip || typeof window === 'undefined') return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const w = Math.min(310, vw - 24)
    const measuredH = tipRef.current?.offsetHeight ?? 48 + tip.lines.length * 24
    const pad = 12
    let left = tip.x + pad
    let top = tip.y + pad
    if (left + w > vw - 12) left = Math.max(12, tip.x - w - pad)
    if (top + measuredH > vh - 12) top = Math.max(12, tip.y - measuredH - pad)
    top = Math.max(12, Math.min(vh - measuredH - 12, top))
    setPos({ left, top, width: w })
  }, [tip])

  useEffect(() => {
    if (!tip) return
    const onDown = (e: TouchEvent | MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-has-tip="1"]')) return
      onClose()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const onScroll = () => onClose()
    document.addEventListener('touchstart', onDown, { passive: true })
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => {
      document.removeEventListener('touchstart', onDown)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [tip, onClose])

  if (!tip) return null

  return (
    <div
      ref={tipRef}
      className="ev-tooltip"
      role="tooltip"
      style={{ left: pos.left, top: pos.top, width: pos.width }}
    >
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{tip.title}</div>
      {tip.lines.map((line, i) => (
        <div key={i} style={{ color: 'var(--ev-muted)' }}>
          {line}
        </div>
      ))}
    </div>
  )
}
