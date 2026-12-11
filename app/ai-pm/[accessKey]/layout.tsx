import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { isValidAiPmKey } from '../_lib/auth.server'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params
}: {
  params?: Promise<{ accessKey?: string }>
}): Promise<Metadata> {
  const accessKey = (await params)?.accessKey ?? ''
  if (!isValidAiPmKey(accessKey)) {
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
    title: 'Программа курса: Агентные системы для AI-продакт-менеджеров',
    description:
      'Интерактивный макет программы курса для AI-продакт-менеджеров: объём 4 / 8 / 12 часов, подход к подаче и модули.',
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

export default async function AiPmKeyLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAiPmKey(accessKey)) {
    notFound()
  }

  return <>{children}</>
}
