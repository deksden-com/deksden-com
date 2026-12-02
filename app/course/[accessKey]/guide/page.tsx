import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InterfaceMap } from '../../_components/interface-map'
import { isValidAccessKey } from '../../_lib/auth.server'
import { COURSE_IMAGE_PREFIX } from '../../_lib/config'
import { MODE_RULES, MODEL_MATRIX } from '../../_lib/data'
import { GuideClient } from './guide-client'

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
  return { title: 'Устройство и термины' }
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
            <h1 className="section-title">Устройство окна и три режима работы</h1>
          </div>
        </div>

        <InterfaceMap />
      </section>

      <section className="section">
        <div className="playbook-grid">
          <div className="visual-banner" style={{ marginBottom: 0 }}>
            <img
              src={`${COURSE_IMAGE_PREFIX}/three-modes.jpg`}
              width={1376}
              height={768}
              alt="Три режима работы: Ask, Plan и Agent"
            />
          </div>

          <div className="table-wrap">
            <table className="course-table">
              <thead>
                <tr>
                  <th>Режим</th>
                  <th>Роль</th>
                  <th>Когда выбирать</th>
                </tr>
              </thead>
              <tbody>
                {MODE_RULES.map((row) => (
                  <tr key={row.mode}>
                    <td>
                      <code>{row.mode}</code>
                    </td>
                    <td>{row.role}</td>
                    <td>{row.whenToPick}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Раздел 02 · Глоссарий</div>
            <h2 className="section-title">
              Термины и правила (нажмите на строку для деталей)
            </h2>
          </div>
        </div>

        <GuideClient />
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <div className="section-kicker">Раздел 03 · Модели</div>
            <h2 className="section-title">Выбор линейки и Fast ×2</h2>
          </div>
        </div>

        <div className="table-wrap">
          <table className="course-table">
            <thead>
              <tr>
                <th>Линейка / режим</th>
                <th>Профиль</th>
                <th>Когда использовать</th>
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
