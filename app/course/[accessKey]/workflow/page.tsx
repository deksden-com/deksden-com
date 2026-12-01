import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CopyButton } from '../../_components/copy-button'
import { isValidAccessKey } from '../../_lib/auth.server'
import { COURSE_IMAGE_PREFIX } from '../../_lib/config'
import {
  BROWSER_MODES,
  SLASH_COMMANDS,
  TEMPLATE_SNIPPETS
} from '../../_lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Память и пайплайны'
}

export default async function CourseWorkflowPage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidAccessKey(accessKey)) {
    notFound()
  }

  return (
    <>
      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Практика №1 · Без галлюцинаций</div>
            <h1 className="section-title">
              Гибридный пайплайн: ИИ понимает, скрипт считает, ИИ проверяет
            </h1>
            <p className="section-subtitle">
              Главная ошибка новичков — просить языковую модель в уме складывать
              тысячи строк таблицы. Надёжная схема разделяет смысл и
              детерминированный расчёт.
            </p>
          </div>
        </div>

        <div className="visual-banner">
          <img
            src={`${COURSE_IMAGE_PREFIX}/hybrid-pipeline.jpg`}
            width={1376}
            height={768}
            alt="Гибридный пайплайн обработки данных: сырые документы -> скрипт -> проверенный отчёт"
          />
          <div className="visual-caption">
            <strong>Архитектура надёжного результата:</strong> входные файлы →
            ИИ проектирует скрипт обработки → скрипт даёт 100% точную цифру → ИИ
            проверяет итог и оформляет понятный отчёт.
          </div>
        </div>

        <div className="grid-3">
          <div className="card">
            <span className="badge badge-base" style={{ marginBottom: '8px' }}>
              Шаг 1 · Смысл
            </span>
            <h2 className="card-heading">ИИ понимает вход</h2>
            <p>
              Читает заголовки колонок, форматы дат, неоднородные документы и
              согласовывает с вами правила расчёта в режиме <code>Plan</code>.
            </p>
          </div>
          <div className="card">
            <span className="badge badge-advanced" style={{ marginBottom: '8px' }}>
              Шаг 2 · Код
            </span>
            <h2 className="card-heading">Скрипт считает точно</h2>
            <p>
              Модель пишет короткий воспроизводимый скрипт (Python / JS),
              который обрабатывает 100 или 100 000 строк строго по формулам.
            </p>
          </div>
          <div className="card">
            <span className="badge badge-slate" style={{ marginBottom: '8px' }}>
              Шаг 3 · Вывод
            </span>
            <h2 className="card-heading">ИИ проверяет и оформляет</h2>
            <p>
              Сверяет контрольные суммы, подсвечивает аномалии и упаковывает
              вывод в чистый Markdown, Excel или PDF-отчёт.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Практика №2 · Память проекта</div>
            <h2 className="section-title">
              Контекстное окно, /compact, AGENTS.md и Memory Bank Lite
            </h2>
            <p className="section-subtitle">
              Живой диалог конечен по объёму. Всё, что нужно помнить дольше
              одного разговора, должно лежать не в чате, а в коротких{' '}
              <code>.md</code>-файлах рядом с проектом.
            </p>
          </div>
        </div>

        <div className="visual-banner">
          <img
            src={`${COURSE_IMAGE_PREFIX}/context-memory.jpg`}
            width={1376}
            height={768}
            alt="Схема работы контекстного окна, сжатия /compact и картотеки Memory Bank"
          />
          <div className="visual-caption">
            <strong>Два контура памяти:</strong> слева — временное рабочее окно
            (<code>/compact</code> сжимает старые шаги), справа — постоянная
            картотека проекта (<code>AGENTS.md</code> и <code>memory-bank/</code>).
          </div>
        </div>

        <div className="grid-2">
          {TEMPLATE_SNIPPETS.map((snippet) => (
            <article key={snippet.id} className="prompt-card">
              <div className="prompt-header">
                <div>
                  <span className="badge badge-neutral" style={{ marginBottom: '6px' }}>
                    {snippet.filename}
                  </span>
                  <h3 style={{ margin: 0 }}>{snippet.title}</h3>
                </div>
                <CopyButton text={snippet.content} label="Копировать шаблон" />
              </div>
              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                {snippet.description}
              </p>
              <pre className="prompt-pre">{snippet.content}</pre>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Практика №3 · Границы и браузер</div>
            <h2 className="section-title">
              Песочница (Sandbox), Approve for me и 4 способа работы в сети
            </h2>
          </div>
        </div>

        <div className="visual-banner">
          <img
            src={`${COURSE_IMAGE_PREFIX}/sandbox-guardian.jpg`}
            width={1376}
            height={768}
            alt="Защитная стеклянная песочница для локальных файлов и контрольный шлюз подтверждения Approve"
          />
          <div className="visual-caption">
            <strong>Принцип безопасности:</strong> агент свободно читает
            выделенную папку внутри песочницы, а выход во внешнюю сеть, удаление
            или чувствительные действия проходят через ваш ручной{' '}
            <code>Approve for me</code>.
          </div>
        </div>

        <div className="grid-2">
          {BROWSER_MODES.map((mode) => (
            <div key={mode.id} className="card">
              <span className="badge badge-slate" style={{ marginBottom: '8px' }}>
                {mode.badge}
              </span>
              <h3>{mode.title}</h3>
              <p>{mode.description}</p>
              <div className="card-sand" style={{ padding: '10px 14px', fontSize: '0.88rem' }}>
                <strong>Пример:</strong> {mode.example}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Быстрая шпаргалка команд</div>
            <h2 className="section-title">Полезные слеш-команды и регулярные Tasks</h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="course-table">
            <thead>
              <tr>
                <th>Команда</th>
                <th>Назначение</th>
              </tr>
            </thead>
            <tbody>
              {SLASH_COMMANDS.map((item) => (
                <tr key={item.cmd}>
                  <td>
                    <code>{item.cmd}</code>
                  </td>
                  <td>{item.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
