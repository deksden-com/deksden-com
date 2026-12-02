import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CopyButton } from '../../_components/copy-button'
import { isValidAccessKey } from '../../_lib/auth.server'
import { COURSE_IMAGE_PREFIX } from '../../_lib/config'
import {
  BROWSER_MODES,
  SKILL_AGENT_PROMPTS,
  SKILL_INSTALL_SCOPES,
  SLASH_COMMANDS,
  SLIDES_AGENT_PROMPTS,
  SLIDES_APPROACH_ROWS,
  TEMPLATE_SNIPPETS,
  WORKFLOW_PLAYBOOKS
} from '../../_lib/data'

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
  return { title: 'Память и пайплайны' }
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
            <div className="section-kicker">Практика · 3 базовых рецепта</div>
            <h1 className="section-title">
              Гибридные расчёты, память проекта и границы безопасности
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {WORKFLOW_PLAYBOOKS.map((playbook) => (
            <article key={playbook.id} className="card">
              <div className="playbook-grid">
                <div className="visual-banner" style={{ marginBottom: 0 }}>
                  <img
                    src={`${COURSE_IMAGE_PREFIX}/${playbook.image}`}
                    width={1376}
                    height={768}
                    alt={playbook.alt}
                  />
                </div>
                <div>
                  <span
                    className="badge badge-base"
                    style={{ marginBottom: '8px' }}
                  >
                    {playbook.badge}
                  </span>
                  <h2 className="card-heading">{playbook.title}</h2>
                  <ol className="list-clean">
                    {playbook.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Готовые файлы</div>
            <h2 className="section-title">AGENTS.md и Memory Bank Lite</h2>
          </div>
        </div>

        <div className="grid-2">
          {TEMPLATE_SNIPPETS.map((snippet) => (
            <article key={snippet.id} className="prompt-card">
              <div className="prompt-header">
                <div>
                  <span
                    className="badge badge-neutral"
                    style={{ marginBottom: '4px' }}
                  >
                    {snippet.filename}
                  </span>
                  <h3 style={{ margin: 0 }}>{snippet.title}</h3>
                </div>
                <CopyButton text={snippet.content} label="Копировать" />
              </div>
              <pre className="prompt-pre">{snippet.content}</pre>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              Расширения · Встроенный каталог Codex и skills.sh
            </div>
            <h2 className="section-title">
              Как подключать готовые навыки (Skills) и ставить их через агента
            </h2>
            <p className="section-subtitle">
              Готовый навык (папка с файлом <code>SKILL.md</code>) учит агента
              стабильному приёму: сборке <code>.xlsx/.docx</code>, разбору PDF
              или чистке текста от нейроштампов (<code>humanizer</code>). Не обязательно
              искать команды вручную — можно скопировать строку со{' '}
              <code>skills.sh</code> и попросить агента всё поставить за вас.
            </p>
          </div>
        </div>

        <div className="table-wrap" style={{ marginBottom: '18px' }}>
          <table className="course-table">
            <thead>
              <tr>
                <th>Источник и уровень</th>
                <th>Как подключается</th>
                <th>Куда ложится на диск</th>
                <th>Когда выбирать</th>
              </tr>
            </thead>
            <tbody>
              {SKILL_INSTALL_SCOPES.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.source}</strong>
                  </td>
                  <td>
                    <code>{row.command}</code>
                  </td>
                  <td>
                    <code>{row.location}</code>
                  </td>
                  <td>{row.whenToUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid-2" style={{ marginBottom: '16px' }}>
          {SKILL_AGENT_PROMPTS.map((item) => (
            <article key={item.id} className="prompt-card">
              <div className="prompt-header">
                <div>
                  <span
                    className="badge badge-advanced"
                    style={{ marginBottom: '4px' }}
                  >
                    {item.badge}
                  </span>
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                </div>
                <CopyButton text={item.promptText} label="Копировать" />
              </div>
              <pre className="prompt-pre">{item.promptText}</pre>
            </article>
          ))}
        </div>

        <div className="callout">
          <strong>Правило безопасности и план Б без прав админа:</strong> для
          типовых офисных файлов начинайте со встроенного каталога Codex.
          Перед подключением навыка из <code>skills.sh</code> просите агента
          проверить <code>SKILL.md</code> и скрипты, нет ли лишних команд. Если на рабочем ПК закрыта установка программ, утилита{' '}
          <code>npx</code> не обязательна: скилл — это обычный текст{' '}
          <code>SKILL.md</code>, агент может скачать и положить папку с ним
          напрямую.
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              Презентации · ChatGPT Space / Slides и агентный пайплайн
            </div>
            <h2 className="section-title">
              Как собирать презентации через Codex (скилл slides + humanizer)
            </h2>
            <p className="section-subtitle">
              Быстрые шаблонные слайды можно делать в{' '}
              <strong>ChatGPT Space / Slides</strong> (доступен на тарифах
              Pro, Business и Enterprise, а также постепенно открывается на
              Plus). Для отчётов по таблицам и регулярной аналитики собираем{' '}
              <code>.pptx</code> в Codex через скилл <code>slides</code> из
              каталога Codex, а на воркшопе добавляем поверх него проектный
              скилл в фирменном стиле компании.
            </p>
          </div>
        </div>

        <div className="table-wrap" style={{ marginBottom: '18px' }}>
          <table className="course-table">
            <thead>
              <tr>
                <th>Подход</th>
                <th>Как работает</th>
                <th>Ограничения и когда выбирать</th>
              </tr>
            </thead>
            <tbody>
              {SLIDES_APPROACH_ROWS.map((row) => (
                <tr key={row.id}>
                  <td>
                    <strong>{row.approach}</strong>
                  </td>
                  <td>{row.howItWorks}</td>
                  <td>{row.whenToUse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid-2" style={{ marginBottom: '16px' }}>
          {SLIDES_AGENT_PROMPTS.map((item) => (
            <article key={item.id} className="prompt-card">
              <div className="prompt-header">
                <div>
                  <span
                    className="badge badge-advanced"
                    style={{ marginBottom: '4px' }}
                  >
                    {item.badge}
                  </span>
                  <h3 style={{ margin: 0 }}>{item.title}</h3>
                </div>
                <CopyButton text={item.promptText} label="Копировать" />
              </div>
              <pre className="prompt-pre">{item.promptText}</pre>
            </article>
          ))}
        </div>

        <div className="callout">
          <strong>Если сработала политика безопасности на ПК:</strong> агент не
          будет ломать корпоративные ограничения, а сразу подготовит заявку в
          IT (список программ с назначением, официальные ссылки{' '}
          <code>nodejs.org</code>, <code>python.org</code> и{' '}
          <code>libreoffice.org</code>, команды <code>winget</code> /{' '}
          <code>brew</code> и быструю проверку после установки).
        </div>
      </section>

      <section className="section">
        <div className="grid-2">
          <div>
            <div className="section-header">
              <div>
                <div className="section-kicker">Сеть</div>
                <h2 className="section-title">4 способа работы в браузере</h2>
              </div>
            </div>
            <div className="table-wrap">
              <table className="course-table">
                <thead>
                  <tr>
                    <th>Режим</th>
                    <th>Доступ</th>
                    <th>Применение</th>
                  </tr>
                </thead>
                <tbody>
                  {BROWSER_MODES.map((m) => (
                    <tr key={m.id}>
                      <td>
                        <strong>{m.title}</strong>
                      </td>
                      <td>
                        <span className="badge badge-slate">{m.badge}</span>
                      </td>
                      <td>{m.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <div className="section-header">
              <div>
                <div className="section-kicker">Управление</div>
                <h2 className="section-title">Слеш-команды и Tasks</h2>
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
          </div>
        </div>
      </section>
    </>
  )
}
