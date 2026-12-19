import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { BirdAvatar } from '../components/BudgieArt'
import { DiarySection } from '../components/DiarySection'
import { WeightChart } from '../components/WeightChart'
import { useApp } from '../context/useApp'
import {
  latestWeight,
  persistWeight,
  persistWeightDelete,
  persistWeightUpdate,
} from '../lib/birds'
import { ageFromBirthYear, formatGermanDate, isValidIsoDate, sexLabel, todayIso } from '../lib/dates'
import { sortedWeights, weightDeltaLabel } from '../lib/weights'
import { formatGermanGrams, parseWeightGrams, weightInputValue } from '../lib/weightInput'
import type { WeightEntry } from '../types'

export function BirdProfileScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { birds, removeBird, refresh } = useApp()
  const bird = birds.find((item) => item.id === id)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [weightDate, setWeightDate] = useState(todayIso())
  const [weightGrams, setWeightGrams] = useState('')
  const [weightMessage, setWeightMessage] = useState('')
  const [weightError, setWeightError] = useState('')
  const [editing, setEditing] = useState<WeightEntry | null>(null)
  const [editingGrams, setEditingGrams] = useState('')

  if (!bird) {
    return (
      <div>
        <BackButton fallback="/" />
        <p>Dieser Vogel wurde nicht gefunden.</p>
      </div>
    )
  }

  const weight = latestWeight(bird)
  const examplePractice = bird.isExample

  async function addProfileWeight() {
    if (!bird) return
    const grams = parseWeightGrams(weightGrams)
    if (grams === null) {
      setWeightError('Bitte ein Gewicht in Gramm eintragen, zum Beispiel 39,5.')
      setWeightMessage('')
      return
    }
    if (!isValidIsoDate(weightDate)) {
      setWeightError('Bitte ein gültiges Datum für das Gewicht eintragen.')
      setWeightMessage('')
      return
    }
    try {
      await persistWeight(bird.id, weightDate, grams)
    } catch (caught) {
      setWeightError(caught instanceof Error ? caught.message : 'Das Gewicht konnte nicht gespeichert werden.')
      setWeightMessage('')
      return
    }
    await refresh()
    setWeightGrams('')
    setWeightError('')
    setWeightMessage('Das Gewicht ist gespeichert.')
  }

  async function saveEditedWeight() {
    if (!bird || !editing) return
    const grams = parseWeightGrams(editingGrams)
    if (grams === null) {
      setWeightError('Bitte ein gültiges Gewicht eintragen, zum Beispiel 39,5.')
      setWeightMessage('')
      return
    }
    if (!isValidIsoDate(editing.date)) {
      setWeightError('Bitte ein gültiges Datum für das Gewicht eintragen.')
      setWeightMessage('')
      return
    }
    try {
      await persistWeightUpdate(bird.id, editing.id, editing.date, grams)
    } catch (caught) {
      setWeightError(caught instanceof Error ? caught.message : 'Die Messung konnte nicht gespeichert werden.')
      setWeightMessage('')
      return
    }
    await refresh()
    setEditing(null)
    setWeightError('')
    setWeightMessage('Die Messung ist aktualisiert.')
  }

  return (
    <div className="stack">
      <BackButton fallback="/" />
      <section className="card stack">
        <div className="section-head" style={{ justifyContent: 'flex-start' }}>
          <BirdAvatar photoDataUrl={bird.photoDataUrl} name={bird.name} />
          <div>
            <h2 className="page-title">{bird.name}</h2>
            {bird.isExample ? (
              <p className="example-banner">Beispiel-Vogel – jederzeit löschbar</p>
            ) : null}
          </div>
        </div>
        <p>
          {sexLabel(bird.sex)}
          {bird.color ? ` · ${bird.color}` : ''}
        </p>
        <p className="muted">
          Hinweis zur Wachshaut: Beim Hahn ist sie oft kräftig blau, bei der Henne oft
          braun. Es gibt Ausnahmen, zum Beispiel bei manchen Farbschlägen.
        </p>
        {bird.birthYear ? (
          <p>
            Geburtsjahr: {bird.birthYear}
            {ageFromBirthYear(bird.birthYear) ? ` · ${ageFromBirthYear(bird.birthYear)}` : ''}
          </p>
        ) : null}
        {bird.withMeSince ? <p>Bei mir seit: {formatGermanDate(bird.withMeSince)}</p> : null}
        {bird.ringNumber ? <p>Ringnummer: {bird.ringNumber}</p> : null}
      </section>

      <section className="card stack">
        <h2>Gewicht</h2>
        {weight ? (
          <>
            <p>
              Letztes Gewicht: {formatGermanGrams(weight.grams)} am {formatGermanDate(weight.date)}
            </p>
            <p>Veränderung: {weightDeltaLabel(bird.weights)}</p>
          </>
        ) : (
          <p className="muted">Noch kein Gewicht eingetragen.</p>
        )}
        <p className="muted">Das Gewicht wird sofort gespeichert.</p>
        <div className="row-2 weight-entry-row">
          <div className="field">
            <label htmlFor="profile-weight-date">Datum</label>
            <input
              id="profile-weight-date"
              type="date"
              lang="de-DE"
              value={weightDate}
              onChange={(event) => setWeightDate(event.target.value)}
            />
            <p className="muted">{formatGermanDate(weightDate)}</p>
          </div>
          <div className="field">
            <label htmlFor="profile-weight-grams">Gramm</label>
            <input
              id="profile-weight-grams"
              inputMode="decimal"
              value={weightGrams}
              onChange={(event) => setWeightGrams(event.target.value)}
              placeholder="42"
            />
          </div>
        </div>
        <button type="button" className="btn" onClick={() => void addProfileWeight()}>
          Speichern
        </button>
        {weightError ? <p className="error">{weightError}</p> : null}
        {weightMessage ? <p className="success">{weightMessage}</p> : null}
        <WeightChart weights={bird.weights} />
        {[...sortedWeights(bird.weights)].reverse().map((item) => (
          <div key={item.id} className="history-item">
            {editing?.id === item.id ? (
              <div className="stack" style={{ flex: 1 }}>
                <input
                  type="date"
                  value={editing.date}
                  onChange={(event) => setEditing({ ...editing, date: event.target.value })}
                />
                <input
                  inputMode="decimal"
                  value={editingGrams}
                  onChange={(event) => setEditingGrams(event.target.value)}
                />
                <button type="button" className="btn" onClick={() => void saveEditedWeight()}>
                  Änderung speichern
                </button>
                <button type="button" className="btn ghost" onClick={() => setEditing(null)}>
                  Abbrechen
                </button>
              </div>
            ) : (
              <>
                <div>
                  <strong>{formatGermanGrams(item.grams)}</strong>
                  <p className="muted">{formatGermanDate(item.date)}</p>
                </div>
                <div className="weight-row-actions">
                  <button
                    type="button"
                    className="small-btn"
                    onClick={() => {
                      setEditing(item)
                      setEditingGrams(weightInputValue(item.grams))
                    }}
                  >
                    Bearbeiten
                  </button>
                  <button
                    type="button"
                    className="small-btn"
                    onClick={() => {
                      void persistWeightDelete(bird.id, item.id).then(() => refresh())
                    }}
                  >
                    Löschen
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </section>

      <section className="card stack">
        <h2>Krankheiten & Besonderheiten</h2>
        {bird.illnesses.length === 0 ? (
          <p className="muted">Noch keine Einträge.</p>
        ) : (
          bird.illnesses.map((item) => (
            <div key={item.id} className="plain-item">
              <div>
                <strong>{formatGermanDate(item.date)}</strong>
                <p>{item.note}</p>
              </div>
            </div>
          ))
        )}
      </section>

      <DiarySection bird={bird} />

      <section className="card stack">
        <h2>Vorlieben</h2>
        <p>{bird.likes || 'Noch nichts eingetragen.'}</p>
        <h2>Mag er/sie nicht</h2>
        <p>{bird.dislikes || 'Noch nichts eingetragen.'}</p>
      </section>

      <section className="card stack">
        <h2>Tierarzt</h2>
        <p className="muted">
          Bitte einen vogelkundigen Fachtierarzt wählen. Nicht jede Kleintierpraxis
          kennt sich mit Vögeln aus.
        </p>
        {examplePractice ? (
          <>
            <p>Beispiel-Praxis (nicht anrufbar)</p>
            <p className="muted">
              Das ist nur ein Beispiel. Eine echte Nummer trägst du bei deinem eigenen
              Vogel ein.
            </p>
          </>
        ) : (
          <>
            <p>{bird.vetName || 'Noch keine Praxis eingetragen.'}</p>
            {bird.vetPhone ? (
              <a className="tel-link" href={`tel:${bird.vetPhone.replace(/\s+/g, '')}`}>
                Anrufen: {bird.vetPhone}
              </a>
            ) : null}
          </>
        )}
      </section>

      <section className="card stack">
        <h2>Freie Notizen</h2>
        <p>{bird.notes || 'Noch keine Notizen.'}</p>
      </section>

      <Link className="btn" to={`/vogel/${bird.id}/steckbrief`}>
        Steckbrief für den Tierarzt
      </Link>
      <Link className="btn ghost" to={`/vogel/${bird.id}/bearbeiten`}>
        Angaben bearbeiten
      </Link>

      {confirmDelete ? (
        <section className="card stack">
          <p>Möchtest du {bird.name} wirklich löschen? Das kann nicht rückgängig gemacht werden.</p>
          <button
            type="button"
            className="btn danger"
            onClick={() => {
              void removeBird(bird.id).then(() => navigate('/'))
            }}
          >
            Ja, Vogel löschen
          </button>
          <button type="button" className="btn ghost" onClick={() => setConfirmDelete(false)}>
            Abbrechen
          </button>
        </section>
      ) : (
        <button type="button" className="btn secondary" onClick={() => setConfirmDelete(true)}>
          Vogel löschen
        </button>
      )}
    </div>
  )
}
