'use client'

import Lightbox, { type SlideImage } from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'

type Props = {
  slides: SlideImage[]
  index: number
  close: () => void
}

export default function NoteLightbox({ slides, index, close }: Props) {
  return <Lightbox
    open
    close={close}
    slides={slides}
    index={index}
    plugins={[Zoom]}
    zoom={{ maxZoomPixelRatio: 4, scrollToZoom: true }}
    controller={{ aria: true, closeOnBackdropClick: true }}
    carousel={{ finite: true, preload: 1 }}
    render={slides.length === 1 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
    labels={{
      Lightbox: 'Просмотр иллюстраций', 'Photo gallery': 'Иллюстрации к заметке',
      'Zoom in': 'Увеличить', 'Zoom out': 'Уменьшить', Close: 'Закрыть',
      Previous: 'Предыдущая', Next: 'Следующая', Slide: 'Иллюстрация',
      Carousel: 'Галерея', '{index} of {total}': '{index} из {total}'
    }}
  />
}
