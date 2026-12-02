import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { CourseShell } from '../_components/course-shell'
import { getTelegramSupportUrl, isValidAccessKey } from '../_lib/auth.server'
import { coursePdfHref } from '../_lib/config'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params
}: {
  params?: Promise<{ accessKey?: string }>
}): Promise<Metadata> {
  const accessKey = (await params)?.accessKey ?? ''
  if (!isValidAccessKey(accessKey)) {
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
    title: {
      default: 'Практический курс: ИИ-агенты для бизнеса',
      template: '%s — ИИ-агенты для бизнеса'
    },
    description:
      'Закрытый учебный справочник по работе с ИИ-агентами: установка, режимы работы, память, гибридные пайплайны и готовые промпты.',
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

export default async function CourseKeyLayout({
  children,
  params
}: {
  children: ReactNode
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAccessKey(accessKey)) {
    notFound()
  }

  return (
    <CourseShell
      accessKey={accessKey}
      pdfDownloadUrl={coursePdfHref(accessKey)}
      telegramSupportUrl={getTelegramSupportUrl()}
    >
      {children}
    </CourseShell>
  )
}
