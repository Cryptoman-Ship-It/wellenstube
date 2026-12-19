import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { BirdAvatar } from '../components/BudgieArt'
import { useApp } from '../context/useApp'
import {
  addIllness,
  addWeight,
  createEmptyBird,
  getBird,
  INVALID_ILLNESS_DATE_MESSAGE,
  removeIllness,
  removeWeight,
  updateIllness,
  validateBirdName,
} from '../lib/birds'
import { formatGermanDate, isValidIsoDate, todayIso } from '../lib/dates'
import { formatGermanGrams, parseWeightGrams } from '../lib/weightInput'
import { sortedWeights } from '../lib/weights'
import { compressImageFile } from '../lib/photos'
import type { Bird, Sex } from '../types'

export function BirdFormScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { upsertBird } = useApp()
  const isEdit = Boolean(id)
  const [bird, setBird] = useState<Bird>(() => createEmptyBird())
  const [error, setError] = useState('')
  const [illnessDate, setIllnessDate] = useState(todayIso())
  const [illnessNote, setIllnessNote] = useState('')
  const [editingIllnessId, setEditingIllnessId] = useState<string | null>(null)
  const [editingIllnessDate, setEditingIllnessDate] = useState('')
  const [editingIllnessNote, setEditingIllnessNote] = useState('')
  const [weightDate, setWeightDate] = useState(todayIso())
  const [weightGrams, setWeightGrams] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    if (!id) return
    void getBird(id).then((found) => {
      if (found) {
        setBird(found)
      } else {
        setMissing(true)
      }
      setLoading(false)
    })
  }, [id])

  const title = useMemo(
    () => (isEdit ? 'Vogel bearbeiten' : 'Vogel hinzufügen'),
    [isEdit],
  )

  async function onPhoto(file: File | undefined) {
    if (!file) return
    try {
      const photoDataUrl = await compressImageFile(file)
      setBird((current) => ({ ...current, photoDataUrl }))
    } catch {
      setError('Das Foto konnte nicht gelesen werden. Bitte versuche ein anderes Bild.')
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const nameError = validateBirdName(bird.name)
    if (nameError) {
      setError(nameError)
      return
    }
    try {
      const saved = await upsertBird(bird)
      navigate(`/vogel/${saved.id}`)
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : 'Die Angaben konnten nicht gespeichert werden.',
      )
    }
  }

  if (loading) {
    return <p>Einen Moment …</p>
  }

  if (missing) {
    return (
      <div>
        <BackButton fallback="/" />
        <p>Dieser Vogel wurde nicht gefunden.</p>
      </div>
    )
  }

  return (
    <form className="stack" onSubmit={(event) => void onSubmit(event)}>
      <BackButton fallback={isEdit ? `/vogel/${bird.id}` : '/'} />
      <h2 className="page-title">{title}</h2>
      <p className="lead">Nur der Name ist Pflicht. Alles andere kannst du später ergänzen.</p>
      {!isEdit ? (
        <p className="note">
          Ein neuer Vogel bleibt zuerst in einem eigenen Käfig, mindestens 2 Wochen,
          besser bis zu 6 Wochen. Vor dem Zusammenführen gehört eine Untersuchung beim
          vogelkundigen Tierarzt dazu.
        </p>
      ) : null}

      <section className="card stack">
        <div className="section-head">
          <BirdAvatar photoDataUrl={bird.photoDataUrl} name={bird.name || 'Vogel'} />
          <div className="stack" style={{ flex: 1 }}>
            <label className="btn secondary">
              Foto aufnehmen
              <input
                className="hidden-file"
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(event) => void onPhoto(event.target.files?.[0])}
              />
            </label>
            <label className="btn ghost">
              Aus Galerie wählen
              <input
                className="hidden-file"
                type="file"
                accept="image/*"
                onChange={(event) => void onPhoto(event.target.files?.[0])}
              />
            </label>
          </div>
        </div>

        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            value={bird.name}
            onChange={(event) => setBird({ ...bird, name: event.target.value })}
            autoComplete="off"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="sex">Geschlecht</label>
          <select
            id="sex"
            value={bird.sex}
            onChange={(event) => setBird({ ...bird, sex: event.target.value as Sex })}
          >
            <option value="hahn">Hahn</option>
            <option value="henne">Henne</option>
            <option value="unbekannt">Unbekannt</option>
          </select>
          <p className="muted">
            Hinweis: Beim Hahn ist die Wachshaut oft kräftig blau, bei der Henne oft
            braun. Es gibt Ausnahmen.
          </p>
        </div>

        <div className="field">
          <label htmlFor="color">Farbe / Zeichnung</label>
          <input
            id="color"
            value={bird.color}
            onChange={(event) => setBird({ ...bird, color: event.target.value })}
          />
        </div>

        <div className="row-2">
          <div className="field">
            <label htmlFor="birthYear">Geburtsjahr / Alter</label>
            <input
              id="birthYear"
              inputMode="numeric"
              value={bird.birthYear}
              onChange={(event) => setBird({ ...bird, birthYear: event.target.value })}
              placeholder="zum Beispiel 2022"
            />
          </div>
          <div className="field">
            <label htmlFor="since">Bei mir seit</label>
            <input
              id="since"
              type="date"
              value={bird.withMeSince}
              onChange={(event) => setBird({ ...bird, withMeSince: event.target.value })}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="ring">Ringnummer</label>
          <input
            id="ring"
            value={bird.ringNumber}
            onChange={(event) => setBird({ ...bird, ringNumber: event.target.value })}
          />
        </div>
      </section>

      <section className="card stack">
        <h2>Krankheiten & Besonderheiten</h2>
        <div className="row-2">
          <div className="field">
            <label htmlFor="illness-date">Datum</label>
            <input
              id="illness-date"
              type="date"
              value={illnessDate}
              onChange={(event) => setIllnessDate(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="illness-note">Notiz</label>
            <input
              id="illness-note"
              value={illnessNote}
              onChange={(event) => setIllnessNote(event.target.value)}
            />
          </div>
        </div>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            if (!illnessNote.trim()) return
            if (!isValidIsoDate(illnessDate)) {
              setError(INVALID_ILLNESS_DATE_MESSAGE)
              return
            }
            try {
              setBird(addIllness(bird, illnessDate, illnessNote))
              setIllnessNote('')
              setError('')
            } catch (caught) {
              setError(
                caught instanceof Error ? caught.message : INVALID_ILLNESS_DATE_MESSAGE,
              )
            }
          }}
        >
          Eintrag hinzufügen
        </button>
        {bird.illnesses.map((item) => (
          <div key={item.id} className="history-item">
            {editingIllnessId === item.id ? (
              <div className="stack" style={{ flex: 1 }}>
                <input
                  type="date"
                  value={editingIllnessDate}
                  onChange={(event) => setEditingIllnessDate(event.target.value)}
                />
                <input
                  value={editingIllnessNote}
                  onChange={(event) => setEditingIllnessNote(event.target.value)}
                />
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    if (!editingIllnessNote.trim()) {
                      setError('Bitte eine Notiz eintragen.')
                      return
                    }
                    if (!isValidIsoDate(editingIllnessDate)) {
                      setError(INVALID_ILLNESS_DATE_MESSAGE)
                      return
                    }
                    try {
                      setBird(updateIllness(bird, item.id, editingIllnessDate, editingIllnessNote))
                      setEditingIllnessId(null)
                      setError('')
                    } catch (caught) {
                      setError(
                        caught instanceof Error ? caught.message : INVALID_ILLNESS_DATE_MESSAGE,
                      )
                    }
                  }}
                >
                  Änderung speichern
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setEditingIllnessId(null)}
                >
                  Abbrechen
                </button>
              </div>
            ) : (
              <>
                <div>
                  <strong>{formatGermanDate(item.date) || 'Datum fehlt'}</strong>
                  <p>{item.note}</p>
                </div>
                <div className="weight-row-actions">
                  <button
                    type="button"
                    className="small-btn"
                    onClick={() => {
                      setEditingIllnessId(item.id)
                      setEditingIllnessDate(item.date)
                      setEditingIllnessNote(item.note)
                    }}
                  >
                    Bearbeiten
                  </button>
                  <button
                    type="button"
                    className="small-btn"
                    onClick={() => setBird(removeIllness(bird, item.id))}
                  >
                    Entfernen
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </section>

      <section className="card stack">
        <div className="field">
          <label htmlFor="likes">Vorlieben / Lieblingsfutter</label>
          <textarea
            id="likes"
            value={bird.likes}
            onChange={(event) => setBird({ ...bird, likes: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="dislikes">Mag er/sie nicht</label>
          <textarea
            id="dislikes"
            value={bird.dislikes}
            onChange={(event) => setBird({ ...bird, dislikes: event.target.value })}
          />
        </div>
      </section>

      <section className="card stack">
        <h2>Gewicht</h2>
        <div className="row-2">
          <div className="field">
            <label htmlFor="weight-date">Datum</label>
            <input
              id="weight-date"
              type="date"
              value={weightDate}
              onChange={(event) => setWeightDate(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="weight-grams">Gramm</label>
            <input
              id="weight-grams"
              inputMode="decimal"
              value={weightGrams}
              onChange={(event) => setWeightGrams(event.target.value)}
              placeholder="zum Beispiel 42"
            />
          </div>
        </div>
        <p className="muted">
          Sobald ein Name da ist, wird das Gewicht sofort gespeichert.
        </p>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            const grams = parseWeightGrams(weightGrams)
            if (grams === null) {
              setError('Bitte ein Gewicht in Gramm eintragen, zum Beispiel 39,5.')
              return
            }
            if (!isValidIsoDate(weightDate)) {
              setError('Bitte ein gültiges Datum für das Gewicht eintragen.')
              return
            }
            setError('')
            void (async () => {
              try {
                const next = addWeight(bird, weightDate, grams)
                setBird(next)
                if (!validateBirdName(next.name)) {
                  const saved = await upsertBird(next)
                  setBird(saved)
                }
                setWeightGrams('')
              } catch (caught) {
                setError(
                  caught instanceof Error
                    ? caught.message
                    : 'Das Gewicht konnte nicht gespeichert werden.',
                )
              }
            })()
          }}
        >
          Gewicht eintragen
        </button>
        {sortedWeights(bird.weights).map((item) => (
          <div key={item.id} className="history-item">
            <div>
              <strong>{formatGermanGrams(item.grams)}</strong>
              <p className="muted">{formatGermanDate(item.date)}</p>
            </div>
            <button
              type="button"
              className="small-btn"
              onClick={() => {
                void (async () => {
                  const next = removeWeight(bird, item.id)
                  setBird(next)
                  if (!validateBirdName(next.name)) {
                    const saved = await upsertBird(next)
                    setBird(saved)
                  }
                })()
              }}
            >
              Entfernen
            </button>
          </div>
        ))}
      </section>

      <section className="card stack">
        <div className="field">
          <label htmlFor="vet">Tierarzt / Praxis</label>
          <input
            id="vet"
            value={bird.vetName}
            onChange={(event) => setBird({ ...bird, vetName: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="phone">Telefonnummer</label>
          <input
            id="phone"
            type="tel"
            value={bird.vetPhone}
            onChange={(event) => setBird({ ...bird, vetPhone: event.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="notes">Freie Notizen</label>
          <textarea
            id="notes"
            value={bird.notes}
            onChange={(event) => setBird({ ...bird, notes: event.target.value })}
          />
        </div>
      </section>

      {error ? <p className="error">{error}</p> : null}
      <button className="btn" type="submit">
        Speichern
      </button>
    </form>
  )
}
