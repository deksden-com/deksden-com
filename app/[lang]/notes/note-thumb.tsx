'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const RETRY_DELAYS_MS = [600, 1500, 3000] as const

export default function NoteThumb({ src, count }: { src: string; count: number }) {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [failed, setFailed] = useState(false)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const timerRef = useRef<number | null>(null)
  const scheduledAttemptRef = useRef<number | null>(null)
  const mountedRef = useRef(true)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const scheduleRetry = useCallback((currentAttempt: number) => {
    if (!mountedRef.current || scheduledAttemptRef.current === currentAttempt) return
    if (currentAttempt >= RETRY_DELAYS_MS.length) {
      clearTimer()
      scheduledAttemptRef.current = currentAttempt
      setRetrying(false)
      setFailed(true)
      return
    }
    scheduledAttemptRef.current = currentAttempt
    setRetrying(true)
    clearTimer()
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      if (!mountedRef.current) return
      setAttempt(currentAttempt + 1)
    }, RETRY_DELAYS_MS[currentAttempt])
  }, [clearTimer])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      clearTimer()
      scheduledAttemptRef.current = null
    }
  }, [clearTimer])

  useEffect(() => {
    if (loaded || failed) return
    const img = imgRef.current
    if (!img || !img.complete) return
    if (img.naturalWidth > 0) {
      clearTimer()
      setRetrying(false)
      setLoaded(true)
    } else {
      scheduleRetry(attempt)
    }
  }, [attempt, loaded, failed, clearTimer, scheduleRetry])

  return (
    <>
      {!loaded && !failed && <span className="dd-note-thumb-loading" aria-hidden="true" />}
      {failed ? (
        <span className="dd-note-thumb-fallback" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.12 0L6 19" />
          </svg>
        </span>
      ) : (
        <img
          key={attempt}
          ref={imgRef}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className={retrying ? 'is-retrying' : loaded ? 'is-loaded' : undefined}
          onLoad={() => {
            clearTimer()
            setRetrying(false)
            setLoaded(true)
          }}
          onError={() => scheduleRetry(attempt)}
        />
      )}
      {count > 1 && <span className="dd-note-thumb-badge">+{count - 1}</span>}
    </>
  )
}
