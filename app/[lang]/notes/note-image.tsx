'use client'

import { useEffect, useRef, useState } from 'react'

type NoteImageProps = {
  src: string
  thumbSrc: string
  alt: string
}

export default function NoteImage({ src, thumbSrc, alt }: NoteImageProps) {
  const [fullLoaded, setFullLoaded] = useState(false)
  const [fullFailed, setFullFailed] = useState(false)
  const [thumbFailed, setThumbFailed] = useState(false)
  const fullRef = useRef<HTMLImageElement | null>(null)
  const thumbRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const full = fullRef.current
    if (full?.complete) {
      if (full.naturalWidth > 0) setFullLoaded(true)
      else setFullFailed(true)
    }
    const thumb = thumbRef.current
    if (thumb?.complete && thumb.naturalWidth === 0) {
      setThumbFailed(true)
    }
  }, [src, thumbSrc])

  return (
    <span className="dd-note-image-stage">
      {!thumbFailed && (
        <img
          ref={thumbRef}
          src={thumbSrc}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className={'dd-note-image-thumb' + (fullLoaded ? ' is-hidden' : '')}
          onError={() => setThumbFailed(true)}
        />
      )}
      <img
        ref={fullRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        className={
          'dd-note-image-full' +
          (fullLoaded || thumbFailed ? ' is-loaded' : '') +
          (fullFailed && !thumbFailed ? ' is-hidden' : '')
        }
        onLoad={() => setFullLoaded(true)}
        onError={() => setFullFailed(true)}
      />
    </span>
  )
}
