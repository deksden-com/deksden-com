import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { isValidAiPmKpKey } from '../_lib/auth.server'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params
}: {
  params?: Promise<{ accessKey?: string }>
}): Promise<Metadata> {
  const accessKey = (await params)?.accessKey ?? ''
  if (!isValidAiPmKpKey(accessKey)) {
    return {
      title: 'Страница не найдена',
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

  return {
    title:
      'Коммерческое предложение: Агентные технологии как рабочий инструмент для команд',
    description:
      'Программа корпоративного обучения и воркшопа для продуктовых и AI-команд: две плоскости стека, практические сценарии, пилот Adaptigen и прогрессивные пакеты.',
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

export default async function AiPmKpKeyLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAiPmKpKey(accessKey)) {
    notFound()
  }

  return <>{children}</>
}
