import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DemoDashboards } from '../_components/demo-dashboards'
import { isValidOfferKey } from '../_lib/auth.server'
import { OFFER_METHODOLOGY, OFFER_STAGES } from '../_lib/demo-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params
}: {
  params?: Promise<{ accessKey?: string }>
}): Promise<Metadata> {
  const accessKey = (await params)?.accessKey ?? ''
  if (!isValidOfferKey(accessKey)) {
    return {
      title: 'Страница не найдена',
      robots: { index: false, follow: false, nocache: true }
    }
  }

  return {
    title: 'Программа внедрения ИИ-агентов для команды — Вебинар и воркшоп',
    description:
      'Методология обучения, 4 формата поддержки, программа вебинара и живой воркшоп с примерами дашбордов.'
  }
}

const MATERIALS_SHOWCASE = [
  {
    badge: 'Живой доступ 24/7',
    title: 'Поддерживающий мини-сайт',
    image: '/course-assets/images/three-modes.jpg',
    alt: 'Иллюстрация режимов работы агента',
    text: 'Карта интерфейса, аккордеон терминов по уровням, 3 базовых рецепта и 12 копируемых промптов.'
  },
  {
    badge: 'Линейное чтение',
    title: 'Отдельный A4 PDF-справочник',
    image: '/course-assets/images/hybrid-pipeline.jpg',
    alt: 'Гибридный пайплайн обработки таблиц и документов',
    text: '6 структурированных страниц для чтения с начала до конца или печати на рабочий стол.'
  },
  {
    badge: 'Готовый каркас папки',
    title: 'Шаблон Memory Bank Lite',
    image: '/course-assets/images/context-memory.jpg',
    alt: 'Память проекта и картотека AGENTS.md',
    text: 'Готовые файлы AGENTS.md и memory-bank/, чтобы новые треды помнили правила компании с первой секунды.'
  },
  {
    badge: 'Практика и ответы',
    title: 'Мини-практикум + Telegram-чат',
    image: '/course-assets/images/sandbox-guardian.jpg',
    alt: 'Песочница безопасности и подтверждения',
    text: '15–20-минутное домашнее задание после лекции и закрытая группа для разбора первых рабочих кейсов.'
  }
]

export default async function OfferPage({
  params
}: {
  params: Promise<{ accessKey: string }>
}) {
  const { accessKey } = await params
  if (!isValidOfferKey(accessKey)) {
    notFound()
  }

  return (
    <div className="course-shell">
      <header className="course-topbar">
        <div className="course-topbar-inner">
          <div className="course-brand">
            <img
              src="/course-assets/images/course-logo.jpg"
              width={30}
              height={30}
              alt=""
              aria-hidden="true"
              className="course-brand-logo"
            />
            <span>Программа обучения и внедрения ИИ-агентов</span>
          </div>

          <nav className="course-nav" aria-label="Разделы программы">
            <a href="#methodology" className="course-nav-link">
              Подход
            </a>
            <a href="#program" className="course-nav-link">
              Этапы
            </a>
            <a href="#demo" className="course-nav-link">
              Демо-дашборды
            </a>
            <a href="#materials" className="course-nav-link">
              Материалы
            </a>
          </nav>

          <div className="course-actions">
            <a
              href="https://t.me/deksden"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Обсудить запуск · @deksden
            </a>
          </div>
        </div>
      </header>

      <main className="course-main">
        <section className="hero-card">
          <div>
            <div className="hero-eyebrow">
              Предложение программы · Вебинар + Воркшоп
            </div>
            <h1 className="hero-title">
              Переводим команду от случайных чатов к работе с ИИ-агентами на
              реальных данных
            </h1>
            <p className="hero-lead">
              Двухэтапное практическое внедрение: сначала живой вебинар (от
              первых шагов к продвинутой настройке) с записью и домашним
              мини-практикумом, затем — воркшоп с построением двух готовых
              отчётных дашбордов на обезличенных выгрузках компании.
            </p>
            <div className="hero-cta-row">
              <a href="#demo" className="btn btn-primary">
                Посмотреть демо-дашборды
              </a>
              <a href="#program" className="btn">
                Программа в 2 этапа
              </a>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <img
              src="/course-assets/images/hero-workspace.jpg"
              width={1376}
              height={768}
              alt="Рабочая среда ИИ-агента для команды"
              className="hero-visual"
            />
          </div>
        </section>

        <section id="methodology" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Методология усвоения</div>
              <h2 className="section-title">
                Работаем со всеми стилями восприятия информации
              </h2>
              <p className="section-subtitle">
                Обычная обзорная лекция забывается через неделю. Здесь каждая
                роль в команде получает свой удобный формат опоры и обязательный
                выход в практику.
              </p>
            </div>
          </div>

          <div className="grid-2">
            {OFFER_METHODOLOGY.map((item) => (
              <article key={item.title} className="card">
                <span className="badge badge-base" style={{ marginBottom: '8px' }}>
                  {item.badge}
                </span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="program" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Структура программы</div>
              <h2 className="section-title">
                От живого вебинара на демо к воркшопу на данных компании
              </h2>
            </div>
          </div>

          <div className="table-wrap" style={{ marginBottom: '16px' }}>
            <table className="course-table">
              <thead>
                <tr>
                  <th>Этап</th>
                  <th>Кому</th>
                  <th>Что происходит внутри</th>
                  <th>Результат на выходе</th>
                </tr>
              </thead>
              <tbody>
                {OFFER_STAGES.map((row) => (
                  <tr key={row.stage}>
                    <td>
                      <strong>{row.stage}</strong>
                    </td>
                    <td>{row.audience}</td>
                    <td>{row.contents}</td>
                    <td>
                      <strong>{row.deliverable}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="callout callout-sage">
            <strong>Двухслойный принцип лекции («Показать → Назвать → Закрепить»):</strong>{' '}
            первая часть (60 мин) начинается без слайдов теории с 10-минутного
            живого примера на экране и даёт 7 обязательных правил всем
            сотрудникам; вторая часть (35 мин «Под капотом») глубже разбирает
            экономику лимитов, скрипты, память и автоматизацию для офиса и
            аналитиков.
          </div>
        </section>

        <section id="demo" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Пример результата воркшопа · BI с инсайтами</div>
              <h2 className="section-title">
                Два живых дашборда с drilldown-раскладкой и What-If симулятором
              </h2>
              <p className="section-subtitle">
                Вместо сухих цифр — управленческие инструменты уровня профильных
                систем (вроде MoZG / Tenzo): факторный мост причин в рублях,
                нормализация официантов по слотам, тепловая карта, Market Basket,
                интерактивный калькулятор наценки на «лошадок» и арбитраж
                поставщиков. Данные выдуманы; вся математика сведена скриптом.
              </p>
            </div>
          </div>

          <DemoDashboards />
        </section>

        <section id="materials" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Артефакты для команды</div>
              <h2 className="section-title">Что остаётся после обучения</h2>
            </div>
          </div>

          <div className="grid-2">
            {MATERIALS_SHOWCASE.map((card) => (
              <article key={card.title} className="showcase-card">
                <img
                  src={card.image}
                  width={1376}
                  height={768}
                  alt={card.alt}
                />
                <div className="showcase-body">
                  <span
                    className="badge badge-neutral"
                    style={{ marginBottom: '6px' }}
                  >
                    {card.badge}
                  </span>
                  <h3 style={{ margin: '0 0 6px' }}>{card.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                    {card.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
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
                <h2 style={{ margin: '0 0 4px', fontSize: '1.12rem' }}>
                  Следующий шаг — согласовать даты и выгрузки для воркшопа
                </h2>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                  Для подготовки тестового стенда достаточно обезличенных
                  выгрузок таблиц и отзывов по точкам.
                </p>
              </div>
              <a
                href="https://t.me/deksden"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Написать Денису в Telegram (@deksden)
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="course-footer">
        <div className="course-footer-inner">
          <div>
            <strong>Денис Киселёв (Deksden) · Внедрение и обучение ИИ-агентам</strong>
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Закрытая страница презентации программы (noindex).
            </div>
          </div>
          <a
            href="https://t.me/deksden"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm"
          >
            @deksden
          </a>
        </div>
      </footer>
    </div>
  )
}
