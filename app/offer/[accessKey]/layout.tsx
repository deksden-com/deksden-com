import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { isValidOfferKey } from '../_lib/auth.server'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params
}: {
  params?: Promise<{ accessKey?: string }>
}): Promise<Metadata> {
  const accessKey = (await params)?.accessKey ?? ''
  if (!isValidOfferKey(accessKey)) {
    return {
      title: 'Страница не найдена',
      robots: {
        index: false,
        follow: false,
        nocache: true
      }
    }
  }

  return {
    title: 'Программа внедрения ИИ-агентов для команды — Вебинар и воркшоп',
    description:
      'Методология обучения, 4 формата поддержки, программа вебинара и живой воркшоп с примерами дашбордов.',
    icons: {
      icon: '/course-assets/images/course-logo.jpg'
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true
      }
    }
  }
}

export default async function OfferKeyLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidOfferKey(accessKey)) {
    notFound()
  }

  return <>{children}</>
}
