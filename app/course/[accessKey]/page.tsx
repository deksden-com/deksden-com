import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getTelegramSupportUrl,
  isValidAccessKey
} from '../_lib/auth.server'
import {
  COURSE_IMAGE_PREFIX,
  courseHref,
  coursePdfHref
} from '../_lib/config'
import {
  PRACTICUM_TRACKS,
  PROGRAM_MATRIX,
  WORK_VS_CODEX
} from '../_lib/data'
import { InstallTabs } from './install-tabs'

export const dynamic = 'force-dynamic'

export default async function CourseHomePage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAccessKey(accessKey)) {
    notFound()
  }

  const pdfDownloadUrl = coursePdfHref(accessKey)
  const telegramSupportUrl = getTelegramSupportUrl()

  return (
    <>
      <section className="hero-card">
        <div>
          <div className="hero-eyebrow">Справочник участника · ИИ-агенты</div>
          <h1 className="hero-title">
            Рабочая станция с ИИ-агентом: программа, термины и промпты
          </h1>
          <p className="hero-lead">
            Шпаргалка к двум лекциям и воркшопу. Всё показываем на живых
            примерах на экране, а здесь лежат таблицы, команды и шаблоны,
            к которым удобно возвращаться после занятий.
          </p>
          <div className="hero-cta-row">
            <Link
              href={courseHref(accessKey, '/guide')}
              className="btn btn-primary"
            >
              Схема окна и термины
            </Link>
            <Link href={courseHref(accessKey, '/prompts')} className="btn">
              12 промптов
            </Link>
            <a
              href={pdfDownloadUrl}
              download="ai-agents-handbook.pdf"
              className="btn"
            >
              A4 PDF
            </a>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <img
            src={`${COURSE_IMAGE_PREFIX}/hero-workspace.jpg`}
            width={1376}
            height={768}
            alt="Рабочая станция ИИ-агента: проекты, диалог и файлы"
            className="hero-visual"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Карта курса · Показать → Назвать → Закрепить</div>
            <h2 className="section-title">Программа: что разбираем и делаем руками</h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="course-table">
            <thead>
              <tr>
                <th>Модуль</th>
                <th>Формат</th>
                <th>Что делаем руками</th>
                <th>Инструменты</th>
                <th>Результат</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAM_MATRIX.map((row) => (
                <tr key={row.module}>
                  <td>
                    <strong>{row.module}</strong>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{row.format}</span>
                  </td>
                  <td>{row.practice}</td>
                  <td>
                    <code>{row.tools}</code>
                  </td>
                  <td>{row.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Домашнее задание после лекции</div>
            <h2 className="section-title">Мини-практикум на 15–20 минут</h2>
          </div>
        </div>

        <div className="grid-2">
          {PRACTICUM_TRACKS.map((track) => (
            <article key={track.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '8px',
                  flexWrap: 'wrap'
                }}
              >
                <span
                  className={`badge ${
                    track.id === 'base' ? 'badge-base' : 'badge-advanced'
                  }`}
                >
                  {track.badge}
                </span>
                <span className="badge badge-neutral">{track.duration}</span>
              </div>
              <h3>{track.title}</h3>
              <ol className="list-clean" style={{ marginBottom: '12px' }}>
                {track.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div className="card-sand" style={{ fontSize: '0.88rem' }}>
                <strong>Итог в чат:</strong> {track.deliverable}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Инструмент и установка</div>
            <h2 className="section-title">ChatGPT Work vs Codex App и чеклист старта</h2>
          </div>
        </div>

        <div className="table-wrap" style={{ marginBottom: '18px' }}>
          <table className="course-table">
            <thead>
              <tr>
                <th>Критерий</th>
                <th>ChatGPT Work (чат)</th>
                <th>Codex App (рабочая станция)</th>
              </tr>
            </thead>
            <tbody>
              {WORK_VS_CODEX.map((row) => (
                <tr key={row.criterion}>
                  <td>
                    <strong>{row.criterion}</strong>
                  </td>
                  <td>{row.chatgptWork}</td>
                  <td>{row.codexApp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <InstallTabs />
      </section>

      <section className="section">
        <div className="callout">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '14px'
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>
                Поддержка участников и проверка мини-практикума
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                {telegramSupportUrl
                  ? 'Вопросы по установке, запуску скриптов и разбор домашних задач — в учебном Telegram-чате.'
                  : 'Пригласительная ссылка в учебный Telegram-чат выдаётся организатором перед стартом потока.'}
              </p>
            </div>
            <div className="course-actions">
              {telegramSupportUrl ? (
                <a
                  href={telegramSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Открыть Telegram-чат
                </a>
              ) : null}
              <Link href={courseHref(accessKey, '/workflow')} className="btn">
                Память и пайплайны →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
