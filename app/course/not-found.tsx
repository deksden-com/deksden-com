export default function CourseNotFound() {
  return (
    <main className="course-main">
      <section
        className="card"
        style={{ maxWidth: '520px', margin: '64px auto', textAlign: 'center' }}
      >
        <span className="badge badge-neutral" style={{ marginBottom: '12px' }}>
          404
        </span>
        <h1 style={{ margin: '0 0 10px', fontSize: '1.5rem' }}>
          Страница не найдена
        </h1>
        <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
          Проверьте правильность закрытой ссылки или обратитесь к организатору
          для получения актуального адреса.
        </p>
      </section>
    </main>
  )
}
