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
import { COURSE_MODULES } from '../_lib/data'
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
          <div className="hero-eyebrow">Закрытый справочник курса · Версия 1.0</div>
          <h1 className="hero-title">
            ИИ-агенты для реальной работы: от первого запуска до гибридных
            пайплайнов
          </h1>
          <p className="hero-lead">
            Интерактивная шпаргалка к курсу из двух вводных лекций и
            практического воркшопа. Вся терминология, разбор интерфейса, шаблоны
            памяти и проверенные промпты — в одном месте без привязки к лишнему
            шуму.
          </p>
          <div className="hero-cta-row">
            <Link
              href={courseHref(accessKey, '/guide')}
              className="btn btn-primary"
            >
              Устройство и термины
            </Link>
            <Link
              href={courseHref(accessKey, '/prompts')}
              className="btn"
            >
              12 готовых промптов
            </Link>
            <a
              href={pdfDownloadUrl}
              download="ai-agents-handbook.pdf"
              className="btn"
            >
              Скачать A4 PDF
            </a>
          </div>
        </div>

        <div className="hero-visual-wrap">
          <img
            src={`${COURSE_IMAGE_PREFIX}/hero-workspace.jpg`}
            width={1376}
            height={768}
            alt="Иллюстрация рабочей станции ИИ-агента: проекты, диалог и панель файлов"
            className="hero-visual"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Программа обучения</div>
            <h2 className="section-title">
              Логика курса: Показать → Назвать → Закрепить правилом
            </h2>
            <p className="section-subtitle">
              Сначала смотрим живой рабочий сценарий и получаем первый результат
              на реальных файлах, затем называем механики простыми терминами и
              закрепляем воспроизводимыми правилами.
            </p>
          </div>
        </div>

        <div className="grid-3">
          {COURSE_MODULES.map((mod) => (
            <article key={mod.id} className="card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px',
                  gap: '8px'
                }}
              >
                <span className="badge badge-base">{mod.number}</span>
                <span className="badge badge-neutral">{mod.format}</span>
              </div>
              <h3>{mod.title}</h3>
              <p>{mod.goal}</p>
              <ul className="list-clean" style={{ marginBottom: '14px' }}>
                {mod.takeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="card-sand" style={{ padding: '12px 14px', fontSize: '0.88rem' }}>
                <strong>{mod.rule}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Среда работы</div>
            <h2 className="section-title">ChatGPT Work vs Codex App</h2>
            <p className="section-subtitle">
              Важно различать два инструмента внутри одной экосистемы: оба
              полезны, но решают разные классы задач.
            </p>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <span className="badge badge-slate" style={{ marginBottom: '10px' }}>
              Для диалога и быстрых текстов
            </span>
            <h3>ChatGPT Work (веб / десктоп-чат)</h3>
            <p>
              Подходит для быстрых вопросов, мозгового штурма, перевода,
              первичной редакции писем и голосовых созвонов (ChatGPT Voice).
            </p>
            <ul className="list-clean">
              <li>Ограничен прикреплёнными файлами в текущем окне</li>
              <li>Удобен в дороге и с мобильного телефона</li>
              <li>Минимум настройки перед стартом</li>
            </ul>
          </div>

          <div className="card">
            <span className="badge badge-advanced" style={{ marginBottom: '10px' }}>
              Для системной работы в папке
            </span>
            <h3>Codex App (агентная рабочая станция)</h3>
            <p>
              Работает напрямую с вашей локальной папкой, видит дерево файлов,
              пишет и запускает расчётные скрипты, помнит правила через{' '}
              <code>AGENTS.md</code>.
            </p>
            <ul className="list-clean">
              <li>Три явных режима: Ask / Plan / Agent</li>
              <li>Видимый Diff изменений и встроенный терминал</li>
              <li>Изоляция песочницей (Sandbox) + подтверждения Approve for me</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Подготовка до воркшопа</div>
            <h2 className="section-title">Установка на macOS и Windows</h2>
          </div>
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
              gap: '16px'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <h2 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>
                Поддержка участников в Telegram-чате
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
                {telegramSupportUrl
                  ? 'Если приложение не запускается, скрипт выдал ошибку или нужно подсказать правильный режим под вашу задачу — пишите в общий чат поддержки курса.'
                  : 'Ссылка на общий Telegram-чат поддержки выдаётся организатором потока перед первой сессией.'}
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
                  Открыть Telegram-чат поддержки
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
