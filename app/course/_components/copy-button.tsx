'use client'

import { useEffect, useRef, useState } from 'react'

interface CopyButtonProps {
  text: string
  label?: string
}

function legacyCopyText(text: string): boolean {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let succeeded = false
  try {
    succeeded = document.execCommand('copy')
  } catch {
    succeeded = false
  }
  document.body.removeChild(textarea)
  return succeeded
}

export function CopyButton({
  text,
  label = 'Копировать'
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  function scheduleReset() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle')
      timerRef.current = null
    }, 1800)
  }

  async function handleCopy() {
    let copiedOk = false
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text)
        copiedOk = true
      } else {
        copiedOk = legacyCopyText(text)
      }
    } catch {
      copiedOk = legacyCopyText(text)
    }

    setStatus(copiedOk ? 'copied' : 'error')
    scheduleReset()
  }

  const displayText =
    status === 'copied'
      ? 'Скопировано ✓'
      : status === 'error'
        ? 'Не удалось скопировать'
        : label

  return (
    <button
      type="button"
      className="btn btn-sm"
      onClick={handleCopy}
      aria-live="polite"
    >
      {displayText}
    </button>
  )
}
