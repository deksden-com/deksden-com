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
          <h1 className="section-title">
            12 рабочих промптов для документов, таблиц и процессов
          </h1>
          <p className="section-subtitle">
            Каждый шаблон можно скопировать в один клик, подставить свои файлы в
            папке <code>input/</code> и запустить в рекомендованном режиме (
            <code>Ask</code>, <code>Plan</code> или <code>Agent</code>).
          </p>
        </div>
      </div>

      <PromptsClient />
    </section>
  )
}
