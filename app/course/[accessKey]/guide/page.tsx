import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InterfaceMap } from '../../_components/interface-map'
import { isValidAccessKey } from '../../_lib/auth.server'
import { COURSE_IMAGE_PREFIX } from '../../_lib/config'
import { MODEL_MATRIX } from '../../_lib/data'
import { GuideClient } from './guide-client'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Устройство и термины'
}

export default async function CourseGuidePage({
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
            <div className="section-kicker">Раздел 01 · Карта окна</div>
            <h1 className="section-title">Устройство рабочего окна агента</h1>
            <p className="section-subtitle">
              Интерфейс агентного приложения состоит из трёх понятных зон.
              Нажмите на любую зону ниже, чтобы увидеть, за что отвечает каждый
              переключатель.
            </p>
          </div>
        </div>

        <InterfaceMap />
      </section>

      <section className="section">
        <div className="visual-banner">
          <img
            src={`${COURSE_IMAGE_PREFIX}/three-modes.jpg`}
            width={1376}
            height={768}
            alt="Три режима работы: диалог Ask, чертёж Plan и исполнение Agent"
          />
          <div className="visual-caption">
            <strong>Три режима по цене ошибки:</strong> консультация (<code>Ask</code>)
            не трогает файлы → чертёж (<code>Plan</code>) согласует шаги до
            изменений → исполнитель (<code>Agent</code>) запускает действия в
            выделенной папке.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Раздел 02 · Глоссарий с уровнями</div>
            <h2 className="section-title">
              Ключевые термины: от базы первого дня к продвинутым механизмам
            </h2>
            <p className="section-subtitle">
              Фильтруйте по уровню: сначала освойте базовые 7 понятий, а к
              продвинутым переходите, когда появятся регулярные рабочие проекты.
            </p>
          </div>
        </div>

        <GuideClient />
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Раздел 03 · Модели и скорость</div>
            <h2 className="section-title">
              Как выбирать модель и режимы Fast ×2 / Ultrafast
            </h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="course-table">
            <thead>
              <tr>
                <th>Линейка / режим</th>
                <th>Профиль</th>
                <th>Сильная сторона</th>
                <th>Когда выбирать</th>
              </tr>
            </thead>
            <tbody>
              {MODEL_MATRIX.map((row) => (
                <tr key={row.family}>
                  <td>
                    <strong>{row.family}</strong>
                  </td>
                  <td>
                    <span className="badge badge-neutral">{row.tier}</span>
                  </td>
                  <td>{row.strength}</td>
                  <td>{row.whenToPick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
