import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { DIARY_TEMPLATES, persistDiaryDelete, persistDiaryEntry } from '../lib/companion'
import { formatGermanDate } from '../lib/dates'
import type { Bird } from '../types'

export function DiarySection({ bird }: { bird: Bird }) {
  const { refresh } = useApp()
  const [note, setNote] = useState('')
  const entries = bird.diary ?? []

  async function add(text: string) {
    if (!text.trim()) return
    await persistDiaryEntry(bird, text)
    await refresh()
    setNote('')
  }

  return (
    <section className="card stack diary-section">
      <h2>Erfolgstagebuch</h2>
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
    </section>
  )
}
