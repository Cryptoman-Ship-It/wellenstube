import { useState } from 'react'
import { useApp } from '../context/useApp'
import { DIARY_TEMPLATES, diaryTitle, persistDiaryDelete, persistDiaryEntry } from '../lib/companion'
import { formatGermanDate } from '../lib/dates'
import type { Bird } from '../types'

export function DiarySection({
  bird,
  collapsible = false,
}: {
  bird: Bird
  collapsible?: boolean
}) {
  const { refresh } = useApp()
  const [note, setNote] = useState('')
  const [open, setOpen] = useState(!collapsible)
  const entries = bird.diary ?? []
  const title = diaryTitle(bird.name)

  async function add(text: string) {
    if (!text.trim()) return
    await persistDiaryEntry(bird, text)
    await refresh()
    setNote('')
  }

  return (
    <section className="card stack diary-section">
      {collapsible ? (
        <button
          type="button"
          className="diary-toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{title}</span>
          <span aria-hidden="true">{open ? '⌃' : '⌄'}</span>
        </button>
      ) : (
        <h2>{title}</h2>
      )}
      {open ? (
        <>
          <p className="muted">Freiwillig und ohne Druck. Ein kleiner Moment reicht.</p>
          <div className="diary-templates">
            {DIARY_TEMPLATES.map((template) => (
              <button
                key={template}
                type="button"
                className="btn ghost"
                onClick={() => void add(template)}
              >
                {template}
              </button>
            ))}
          </div>
          <label className="field" htmlFor={`diary-note-${bird.id}`}>
            <span className="label">Kurze Notiz, wenn du magst</span>
            <input
              id={`diary-note-${bird.id}`}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </label>
          <button type="button" className="btn" onClick={() => void add(note)}>
            Notiz speichern
          </button>
          {entries.length === 0 ? (
            <p className="muted">Noch kein Eintrag.</p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="history-item">
                <div>
                  <strong>{entry.text}</strong>
                  <p className="muted">{formatGermanDate(entry.date)}</p>
                </div>
                <button
                  type="button"
                  className="small-btn"
                  onClick={() => {
                    void persistDiaryDelete(bird, entry.id).then(() => refresh())
                  }}
                >
                  Löschen
                </button>
              </div>
            ))
          )}
        </>
      ) : null}
    </section>
  )
}
