'use client'

import Link, { type LinkProps } from 'next/link'
import { useRouter } from 'next/navigation'
import {
  useCallback,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type TouchEvent
} from 'react'
import type { NoteSummary } from '@/lib/note-format'
import { useNotesPreview } from './notes-preview-context'

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean
  }
}

const PREFETCH_TTL_MS = 30_000
const MAX_PREFETCH_ENTRIES = 120
const HOVER_PREFETCH_DELAY_MS = 80

const prefetchedAt = new Map<string, number>()

function shouldSkipSpeculativePrefetch(): boolean {
  if (typeof navigator === 'undefined') return true
  const nav = navigator as NavigatorWithConnection
  return nav.connection?.saveData === true
}

function recordPrefetch(href: string, now: number): boolean {
  const prev = prefetchedAt.get(href)
  if (prev !== undefined && now - prev < PREFETCH_TTL_MS) return false
  prefetchedAt.delete(href)
  prefetchedAt.set(href, now)
  while (prefetchedAt.size > MAX_PREFETCH_ENTRIES) {
    const oldest = prefetchedAt.keys().next().value
    if (oldest === undefined) break
    prefetchedAt.delete(oldest)
  }
  return true
}

export type NoteLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  Omit<LinkProps, 'href' | 'prefetch'> & {
    href: string
    preview?: NoteSummary | null
    prefetchIntent?: boolean
    children: ReactNode
  }

export default function NoteLink({
  href,
  preview,
  prefetchIntent = true,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onTouchStart,
  onPointerDown,
  onClick,
  children,
  ...rest
}: NoteLinkProps) {
  const router = useRouter()
  const { savePreview } = useNotesPreview()
  const hoverTimerRef = useRef<number | null>(null)

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }, [])

  useEffect(() => clearHoverTimer, [clearHoverTimer])

  const triggerPrefetch = useCallback(() => {
    if (!prefetchIntent || !href.startsWith('/') || href.startsWith('//')) return
    if (shouldSkipSpeculativePrefetch()) return
    if (!recordPrefetch(href, Date.now())) return
    try {
      router.prefetch(href, { kind: 'full' })
    } catch {
      prefetchedAt.delete(href)
    }
  }, [href, prefetchIntent, router])

  const persistPreview = useCallback(() => {
    if (preview) {
      savePreview(preview)
    }
  }, [preview, savePreview])

  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    onPointerEnter?.(event)
    if (event.defaultPrevented || !prefetchIntent || event.pointerType === 'touch') return
    clearHoverTimer()
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null
      triggerPrefetch()
    }, HOVER_PREFETCH_DELAY_MS)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLAnchorElement>) => {
    clearHoverTimer()
    onPointerLeave?.(event)
  }

  const handleFocus = (event: FocusEvent<HTMLAnchorElement>) => {
    onFocus?.(event)
    if (!event.defaultPrevented) {
      triggerPrefetch()
    }
  }

  const handleTouchStart = (event: TouchEvent<HTMLAnchorElement>) => {
    persistPreview()
    onTouchStart?.(event)
    if (!event.defaultPrevented) {
      triggerPrefetch()
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    if (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      persistPreview()
    }
    onPointerDown?.(event)
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    clearHoverTimer()
    if (
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      persistPreview()
    }
    onClick?.(event)
  }

  return (
    <Link
      href={href}
      prefetch={false}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onTouchStart={handleTouchStart}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Link>
  )
}
