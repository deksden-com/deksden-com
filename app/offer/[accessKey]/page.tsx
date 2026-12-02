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
      'Методология обучения, 4 формата материалов, программа вебинара и живой воркшоп с примерами дашбордов.'
  }
}

const MATERIALS_SHOWCASE = [
  {
    badge: 'Веб-справочник',
    title: 'Поддерживающий мини-сайт',
    image: '/course-assets/images/three-modes.jpg',
    alt: 'Три режима работы агента: Ask, Plan и Agent',
    text: 'Схема окна, короткий словарь терминов с фильтром по сложности, рабочие сценарии, инструкция по Skills и 16 готовых промптов с кнопкой копирования.'
  },
  {
    badge: 'Для чтения подряд',
    title: 'Отдельный A4 PDF-справочник',
    image: '/course-assets/images/hybrid-pipeline.jpg',
    alt: 'Гибридный пайплайн обработки таблиц и документов',
    text: '7 страниц формата А4. Удобно прочитать последовательно за один присест или распечатать на стол.'
  },
  {
    badge: 'Каркас папки',
    title: 'Шаблон Memory Bank Lite',
    image: '/course-assets/images/context-memory.jpg',
    alt: 'Контекстное окно и картотека памяти проекта',
    text: 'Файлы правил AGENTS.md и memory-bank/, чтобы каждый новый диалог с агентом сразу знал стандарты вашей компании.'
  },
  {
    badge: 'Домашнее задание',
    title: 'Мини-практикум и Telegram-чат',
    image: '/course-assets/images/sandbox-guardian.jpg',
    alt: 'Защищённая песочница и шлюз подтверждения действий',
    text: 'Короткое задание на 15–20 минут после лекции и закрытый чат, где разбираем первые скрипты и вопросы команды.'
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
            <span>Обучение и воркшоп по ИИ-агентам</span>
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
              Написать · @deksden
            </a>
          </div>
        </div>
      </header>

      <main className="course-main">
        <section className="hero-card">
          <div>
            <div className="hero-eyebrow">Программа · Вебинар и воркшоп</div>
            <h1 className="hero-title">
              Переводим команду на работу с ИИ-агентами на её собственных
              данных
            </h1>
            <p className="hero-lead">
              Два шага: сначала живой вебинар с записью и коротким домашним
              практикумом, затем воркшоп, где на обезличенных выгрузках компании
              собираем два управленческих дашборда.
            </p>
            <div className="hero-cta-row">
              <a href="#demo" className="btn btn-primary">
                Открыть демо-дашборды
              </a>
              <a href="#program" className="btn">
                Смотреть программу
              </a>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <img
              src="/course-assets/images/hero-workspace.jpg"
              width={1376}
              height={768}
              alt="Рабочая среда ИИ-агента"
              className="hero-visual"
            />
          </div>
        </section>

        <section id="methodology" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Методология</div>
              <h2 className="section-title">
                Подстраиваем подачу под разные привычки восприятия
              </h2>
              <p className="section-subtitle">
                Обычный вебинар выветривается через неделю, потому что одному
                сотруднику проще слушать, другому удобнее веб-справочник под
                рукой, третьему нужна бумажная шпаргалка, а четвёртому важно
                потрогать всё на практике. Мы закрываем все четыре формата.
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
              <div className="section-kicker">Как устроено обучение</div>
              <h2 className="section-title">Два этапа: вебинар и воркшоп</h2>
            </div>
          </div>

          <div className="table-wrap" style={{ marginBottom: '16px' }}>
            <table className="course-table">
              <thead>
                <tr>
                  <th>Этап</th>
                  <th>Кто участвует</th>
                  <th>Что делаем</th>
                  <th>Что остаётся после</th>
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
            <strong>Почему вебинар разделён на два слоя:</strong> первые 60 минут
            начинаем с 10-минутного живого показа без теории и даём 7 базовых
            правил, понятных каждому сотруднику. Во вторые 35 минут («Под
            капотом») переходим к лимитам, скриптам, памяти проектов и
            автоматизации — туда, куда обычно приходят офис и аналитики.
          </div>
        </section>

        <section id="demo" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Живой пример для воркшопа</div>
              <h2 className="section-title">
                Два дашборда с раскрытием деталей и симулятором цен
              </h2>
              <p className="section-subtitle">
                Таблицы и отчёты строим по принципу профильных аналитических
                систем вроде MoZG и Tenzo: видна не голая цифра за месяц, а
                причина с точностью до рубля. Данные ниже выдуманы для
                демонстрации; все суммы сведены кодом.
              </p>
            </div>
          </div>

          <DemoDashboards />
        </section>

        <section id="materials" className="section">
          <div className="section-header">
            <div>
              <div className="section-kicker">Что получает команда</div>
              <h2 className="section-title">Материалы после обучения</h2>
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
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--ink-secondary)',
                      fontSize: '0.92rem'
                    }}
                  >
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
                <p
                  style={{
                    margin: 0,
                    color: 'var(--ink-secondary)',
                    fontSize: '0.92rem'
                  }}
                >
                  Для подготовки стенда подойдут обезличенные выгрузки продаж,
                  закупок и отзывов.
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
            <strong>Денис Киселёв (Deksden) · Внедрение ИИ и обучение команд</strong>
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Закрытая страница программы (noindex).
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
