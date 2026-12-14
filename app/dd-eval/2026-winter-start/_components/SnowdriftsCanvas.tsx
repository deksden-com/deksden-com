'use client'

import { useEffect, useRef } from 'react'

interface Snowflake {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  alpha: number
  sway: number
}

interface SnowdriftsCanvasProps {
  enabled: boolean
}

const BINS = 96

export function SnowdriftsCanvas({ enabled }: SnowdriftsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !enabled || typeof window === 'undefined') return

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionMq.matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let paused = document.hidden

    const heights = new Float32Array(BINS)
    const ptX = new Float32Array(BINS)
    const ptY = new Float32Array(BINS)

    const sizeCanvas = (w: number, h: number) => {
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
    }

    const initDrifts = (w: number, h: number) => {
      const mobile = w < 640
      const base = mobile ? 9 : 14
      const amp = mobile ? 6 : 9
      for (let i = 0; i < BINS; i++) {
        const u = i / (BINS - 1)
        const wave =
          Math.sin(u * Math.PI * 2.2) * amp * 0.55 +
          Math.cos(u * Math.PI * 5.0 + 0.8) * amp * 0.35 +
          amp * 0.45
        heights[i] = Math.min(mobile ? 34 : 54, Math.max(6, base + wave))
      }
      sizeCanvas(w, h)
    }

    initDrifts(width, height)

    const darkMq = window.matchMedia('(prefers-color-scheme: dark)')
    let palette = {
      back: 'rgba(186, 210, 240, 0.42)',
      front: 'rgba(255, 255, 255, 0.9)',
      stroke: 'rgba(191, 212, 238, 0.75)',
      flake: '148, 178, 214',
    }
    const updatePalette = () => {
      const attr = document.documentElement.getAttribute('data-theme')
      const isDark = attr === 'dark' || (attr !== 'light' && darkMq.matches)
      palette = isDark
        ? {
            back: 'rgba(148, 181, 224, 0.22)',
            front: 'rgba(232, 241, 255, 0.72)',
            stroke: 'rgba(255, 255, 255, 0.35)',
            flake: '226, 238, 255',
          }
        : {
            back: 'rgba(186, 210, 240, 0.42)',
            front: 'rgba(255, 255, 255, 0.9)',
            stroke: 'rgba(191, 212, 238, 0.75)',
            flake: '148, 178, 214',
          }
    }
    updatePalette()

    const themeObs = new MutationObserver(updatePalette)
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    darkMq.addEventListener('change', updatePalette)

    const flakeCount = width < 640 ? 22 : 42
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.3,
      alpha: 0.35 + Math.random() * 0.45,
      sway: Math.random() * Math.PI * 2,
    }))

    const depositSnow = (x: number, radius: number) => {
      const mobile = width < 640
      const cap = mobile ? 36 : 56
      const center = Math.max(
        0,
        Math.min(BINS - 1, Math.round((x / Math.max(1, width)) * (BINS - 1)))
      )
      const amt = Math.min(0.45, 0.16 + radius * 0.08)
      for (let offset = -2; offset <= 2; offset++) {
        const idx = center + offset
        if (idx >= 0 && idx < BINS) {
          const weight = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.55 : 0.2
          heights[idx] = Math.min(cap, heights[idx] + amt * weight)
        }
      }
    }

    const drawDriftLayer = (
      scaleOffset: number,
      phaseShift: number,
      fillStyle: string,
      strokeStyle?: string
    ) => {
      ctx.beginPath()
      ctx.moveTo(0, height)
      const step = width / (BINS - 1)
      for (let i = 0; i < BINS; i++) {
        const j = (i + phaseShift + BINS) % BINS
        ptX[i] = i * step
        ptY[i] = height - heights[j] * scaleOffset
      }
      ctx.lineTo(ptX[0], ptY[0])
      for (let i = 0; i < BINS - 1; i++) {
        const mx = (ptX[i] + ptX[i + 1]) / 2
        const my = (ptY[i] + ptY[i + 1]) / 2
        ctx.quadraticCurveTo(ptX[i], ptY[i], mx, my)
      }
      ctx.lineTo(ptX[BINS - 1], ptY[BINS - 1])
      ctx.lineTo(width, height)
      ctx.closePath()
      ctx.fillStyle = fillStyle
      ctx.fill()
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle
        ctx.lineWidth = 1.1
        ctx.stroke()
      }
    }

    let lastTime = performance.now()
    const tick = (now: number) => {
      if (paused || motionMq.matches) return
      const dt = Math.min(48, Math.max(8, now - lastTime)) / 16.67
      lastTime = now

      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      for (const f of flakes) {
        f.sway += 0.018 * dt
        f.x += (f.vx + Math.sin(f.sway) * 0.25) * dt
        f.y += f.vy * dt

        if (f.x < -6) f.x = width + 6
        if (f.x > width + 6) f.x = -6

        const binIdx = Math.max(
          0,
          Math.min(BINS - 1, Math.floor((f.x / Math.max(1, width)) * BINS))
        )
        const groundY = height - heights[binIdx] * 0.9

        if (f.y >= groundY) {
          depositSnow(f.x, f.r)
          f.y = -4 - Math.random() * 20
          f.x = Math.random() * width
        }

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${palette.flake}, ${f.alpha})`
        ctx.fill()
      }

      drawDriftLayer(1.18, 12, palette.back)
      drawDriftLayer(1.0, 0, palette.front, palette.stroke)
      ctx.restore()

      rafId = window.requestAnimationFrame(tick)
    }

    const startOrStop = () => {
      window.cancelAnimationFrame(rafId)
      if (!paused && !motionMq.matches) {
        lastTime = performance.now()
        rafId = window.requestAnimationFrame(tick)
      } else {
        ctx.clearRect(0, 0, width * dpr, height * dpr)
      }
    }

    const onVisibility = () => {
      paused = document.hidden
      startOrStop()
    }

    const onMotionChange = () => startOrStop()

    const onResize = () => {
      const nw = window.innerWidth
      const nh = window.innerHeight
      const ndpr = Math.min(window.devicePixelRatio || 1, 2)
      const cap = nw < 640 ? 36 : 56
      for (let i = 0; i < BINS; i++) {
        if (heights[i] > cap) heights[i] = cap
      }
      if (nw !== width || Math.abs(nh - height) > 90 || ndpr !== dpr) {
        width = nw
        height = nh
        dpr = ndpr
        sizeCanvas(width, height)
      }
    }

    document.addEventListener('visibilitychange', onVisibility)
    motionMq.addEventListener('change', onMotionChange)
    window.addEventListener('resize', onResize)
    startOrStop()

    return () => {
      window.cancelAnimationFrame(rafId)
      themeObs.disconnect()
      darkMq.removeEventListener('change', updatePalette)
      motionMq.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [enabled])

  if (!enabled) return null

  return <canvas ref={canvasRef} className="ev-snow-canvas" aria-hidden="true" />
}
