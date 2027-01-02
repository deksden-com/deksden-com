export default function NotesFeedLoading() {
  return (
    <main className="dd-notes" aria-busy="true">
      <h1>Заметки</h1>
      <p className="dd-note-meta" role="status">DEKSDEN notes · Загружаю ленту…</p>
      <div className="dd-skel-search" aria-hidden="true" />
      <div className="dd-notes-loading-list" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <div key={index} className="dd-note-preview">
            <div className="dd-note-preview-main">
              <span className="dd-skel-line is-meta" />
              <span className="dd-skel-bar is-feed-title" />
              <span className="dd-skel-line" />
              <span className="dd-skel-line is-medium" />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
