import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { BirdAvatar } from '../components/BudgieArt'
import { useApp } from '../context/AppContext'
import { latestWeight, persistWeight } from '../lib/birds'
import { ageFromBirthYear, formatGermanDate, sexLabel, todayIso } from '../lib/dates'

export function BirdProfileScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { birds, removeBird, refresh } = useApp()
  const bird = birds.find((item) => item.id === id)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [weightDate, setWeightDate] = useState(todayIso())
  const [weightGrams, setWeightGrams] = useState('')
  const [weightMessage, setWeightMessage] = useState('')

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
    const grams = Number.parseFloat(weightGrams.replace(',', '.'))
    if (!Number.isFinite(grams) || grams <= 0) {
      setWeightMessage('Bitte ein Gewicht in Gramm eintragen.')
      return
    }
    await persistWeight(bird.id, weightDate, grams)
    await refresh()
    setWeightGrams('')
    setWeightMessage('Das Gewicht ist gespeichert.')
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
        {weight ? <p>Letztes Gewicht: {weight.grams} g am {formatGermanDate(weight.date)}</p> : null}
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

      <section className="card stack">
        <h2>Vorlieben</h2>
        <p>{bird.likes || 'Noch nichts eingetragen.'}</p>
        <h2>Mag er/sie nicht</h2>
        <p>{bird.dislikes || 'Noch nichts eingetragen.'}</p>
      </section>

      <section className="card stack">
        <h2>Gewicht</h2>
        <p className="muted">Das Gewicht wird sofort gespeichert.</p>
        <div className="row-2">
          <div className="field">
            <label htmlFor="profile-weight-date">Datum</label>
            <input
              id="profile-weight-date"
              type="date"
              value={weightDate}
              onChange={(event) => setWeightDate(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="profile-weight-grams">Gramm</label>
            <input
              id="profile-weight-grams"
              inputMode="decimal"
              value={weightGrams}
              onChange={(event) => setWeightGrams(event.target.value)}
              placeholder="zum Beispiel 42"
            />
          </div>
        </div>
        <button type="button" className="btn" onClick={() => void addProfileWeight()}>
          Gewicht speichern
        </button>
        {weightMessage ? <p className="success">{weightMessage}</p> : null}
        {bird.weights.length === 0 ? (
          <p className="muted">Noch kein Gewicht eingetragen.</p>
        ) : (
          bird.weights.map((item) => (
            <div key={item.id} className="plain-item">
              <strong>{item.grams} g</strong>
              <span>{formatGermanDate(item.date)}</span>
            </div>
          ))
        )}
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
