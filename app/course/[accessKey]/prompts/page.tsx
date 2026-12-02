import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isValidAccessKey } from '../../_lib/auth.server'
import { PromptsClient } from './prompts-client'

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
      robots: { index: false, follow: false, nocache: true }
    }
  }
  return { title: 'Библиотека промптов' }
}

export default async function CoursePromptsPage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAccessKey(accessKey)) {
    notFound()
  }

  return (
    <section className="section">
      <div className="section-header">
        <div>
          <div className="section-kicker">Практическая библиотека</div>
          <h1 className="section-title">16 промптов для рабочих задач</h1>
          <p className="section-subtitle">
            Копируйте готовый запрос, кладите свои файлы в <code>input/</code>{' '}
            и запускайте в режиме из плашки (<code>Ask</code>,{' '}
            <code>Plan</code> или <code>Agent</code>).
          </p>
        </div>
      </div>

      <PromptsClient />
    </section>
  )
}
