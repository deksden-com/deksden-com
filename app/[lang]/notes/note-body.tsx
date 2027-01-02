'use client'

import dynamic from 'next/dynamic'
import { useState, type MouseEvent, type ReactNode } from 'react'

const NoteLightbox = dynamic(() => import('./note-lightbox'), { ssr: false })

type Gallery = {
  slides: { src: string; alt: string }[]
  index: number
  trigger: HTMLAnchorElement
}

export default function NoteBody({ children }: { children: ReactNode }) {
  const [gallery, setGallery] = useState<Gallery | null>(null)

  function open(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const trigger = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a.dd-note-image')
    if (!trigger || !event.currentTarget.contains(trigger)) return

    // A collapsed Telegram spoiler must stay hidden while browsing the other images.
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a.dd-note-image'))
      .filter(link => !link.closest('details:not([open])') && link.getClientRects().length > 0)
    const index = links.indexOf(trigger)
    if (index === -1) return
    event.preventDefault()
    const slides = links.map(link => ({
      src: link.href,
      alt: link.querySelector<HTMLImageElement>('img:not([aria-hidden="true"])')?.alt ?? ''
    }))
    setGallery({ slides, index, trigger })
  }

  return <>
    <div className="dd-note-body" onClick={open}>{children}</div>
    {gallery && <NoteLightbox slides={gallery.slides} index={gallery.index} close={() => {
      setGallery(null)
      gallery.trigger.focus({ preventScroll: true })
    }} />}
  </>
}
