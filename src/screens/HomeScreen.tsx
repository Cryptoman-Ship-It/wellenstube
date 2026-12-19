import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BirdAvatar } from '../components/BudgieArt'
import { DiarySection } from '../components/DiarySection'
import { useApp } from '../context/useApp'
import { createExampleBird, latestWeight, persistWeight, realBirdCount } from '../lib/birds'
import { formatGermanDate, isValidIsoDate, todayIso } from '../lib/dates'
import { shouldShowWeighPrompt, weighPromptText } from '../lib/companion'
import { createFlockItem } from '../lib/flockCheck'
import { formatGermanGrams, parseWeightGrams } from '../lib/weightInput'

function QuickWeigh({
  birdId,
  birdName,
  onSaved,
  onSavedReset,
}: {
  birdId: string
  birdName: string
  onSaved: () => void
  onSavedReset: () => void
}) {
  const { refresh } = useApp()
  const [open, setOpen] = useState(false)
  const [grams, setGrams] = useState('')
  const [message, setMessage] = useState('')

  async function save() {
    const value = parseWeightGrams(grams)
    if (value === null) {
      setMessage('Bitte ein Gewicht in Gramm eintragen, zum Beispiel 39,5.')
      return
    }
    const date = todayIso()
    if (!isValidIsoDate(date)) {
      setMessage('Bitte ein gültiges Datum für das Gewicht eintragen.')
      return
    }
    try {
      await persistWeight(birdId, date, value)
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : 'Das Gewicht konnte nicht gespeichert werden.')
      return
    }
    await refresh()
    setGrams('')
    setOpen(false)
    setMessage('')
    onSaved()
  }

  if (!open) {
    return (
      <button
        type="button"
        className="btn ghost compact-btn"
        onClick={() => {
          setMessage('')
          setGrams('')
          setOpen(true)
          onSavedReset()
        }}
      >
        Wiegen
      </button>
    )
  }

  return (
    <div className="quick-weigh stack">
      <label className="field" htmlFor={`quick-weigh-${birdId}`}>
        <span className="label">Gewicht von {birdName} in Gramm</span>
        <input
          id={`quick-weigh-${birdId}`}
          inputMode="decimal"
          value={grams}
          onChange={(event) => setGrams(event.target.value)}
          placeholder="zum Beispiel 39,5"
        />
      </label>
      <button type="button" className="btn" onClick={() => void save()}>
        Speichern
      </button>
      {message ? <p className="muted">{message}</p> : null}
    </div>
  )
}

export function HomeScreen() {
  const {
    birds,
    checklist,
    flockItems,
    lastExercise,
    settings,
    weighPromptDismissed,
    upsertBird,
    toggleCheck,
    saveFlock,
    dismissWeighCard,
  } = useApp()
  const [editingList, setEditingList] = useState(false)
  const [draftItems, setDraftItems] = useState(flockItems)
  const [newLabel, setNewLabel] = useState('')
  const [savedBirdId, setSavedBirdId] = useState('')
  const showOnboarding = birds.length === 0

  async function addExample() {
    await upsertBird(createExampleBird())
  }

  async function saveList() {
    await saveFlock(draftItems)
    setEditingList(false)
  }

  return (
    <div className="stack heute-screen">
      <div>
        <h2 className="page-title">Heute</h2>
        <p className="lead">Pflege, Vögel und der Tag auf einen Blick.</p>
      </div>

      {showOnboarding ? (
        <section className="card stack onboarding-card">
          <h2>Willkommen in der Wellenstube</h2>
          <p className="muted">
            Lege deinen Wellensittich an oder probiere die App zuerst mit einem Beispiel aus.
          </p>
          <Link className="btn" to="/vogel/neu">
            Vogel hinzufügen
          </Link>
          <button type="button" className="btn secondary" onClick={() => void addExample()}>
            Mit Beispiel ausprobieren
          </button>
          <p className="example-banner">Beispiel – jederzeit löschbar.</p>
        </section>
      ) : null}

      <section className="card stack tagespflege-card">
        <h2>Tagespflege</h2>
        <div className="tagespflege-list">
        {flockItems.map((item) => {
          const done = Boolean(checklist?.daily[item.id])
          return (
            <label key={item.id} className={done ? 'check-row done' : 'check-row'}>
              <input
                type="checkbox"
                checked={done}
                onChange={() => void toggleCheck('daily', item.id)}
              />
              <span>{item.label}</span>
            </label>
          )
        })}
        </div>
        {editingList ? (
          <div className="stack">
            {draftItems.map((item, index) => (
              <div key={item.id} className="field">
                <label htmlFor={`flock-${item.id}`}>Eintrag {index + 1}</label>
                <input
                  id={`flock-${item.id}`}
                  value={item.label}
                  onChange={(event) =>
                    setDraftItems((current) =>
                      current.map((entry) =>
                        entry.id === item.id ? { ...entry, label: event.target.value } : entry,
                      ),
                    )
                  }
                />
                <button
                  type="button"
                  className="small-btn"
                  onClick={() =>
                    setDraftItems((current) => current.filter((entry) => entry.id !== item.id))
                  }
                >
                  Entfernen
                </button>
              </div>
            ))}
            <div className="field">
              <label htmlFor="flock-new">Neuer Eintrag</label>
              <input
                id="flock-new"
                value={newLabel}
                onChange={(event) => setNewLabel(event.target.value)}
              />
            </div>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                if (!newLabel.trim()) return
                setDraftItems((current) => [...current, createFlockItem(newLabel)])
                setNewLabel('')
              }}
            >
              Eintrag hinzufügen
            </button>
            <button type="button" className="btn" onClick={() => void saveList()}>
              Liste speichern
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setDraftItems(flockItems)
                setEditingList(false)
              }}
            >
              Abbrechen
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setDraftItems(flockItems)
              setEditingList(true)
            }}
          >
            Liste anpassen
          </button>
        )}
      </section>

      {shouldShowWeighPrompt({
        weighDay: settings.weighDay,
        dismissedDate: weighPromptDismissed,
        birds,
      }) ? (
        <section className="card stack weigh-prompt">
          <p>{weighPromptText(birds)}</p>
          <div className="weigh-prompt-actions">
            <button
              type="button"
              className="btn"
              onClick={() => document.getElementById('quick-weigh')?.scrollIntoView({ block: 'start' })}
            >
              Jetzt wiegen
            </button>
            <button type="button" className="btn ghost" onClick={() => void dismissWeighCard()}>
              Heute nicht
            </button>
          </div>
        </section>
      ) : null}

      {birds.length > 0 ? (
        <section className="stack" id="quick-weigh">
          <h2>Deine Vögel</h2>
          {birds.map((bird) => {
            const weight = latestWeight(bird)
            return (
              <article key={bird.id} className="card bird-overview">
                <div className="bird-overview-head">
                  <BirdAvatar photoDataUrl={bird.photoDataUrl} name={bird.name} />
                  <div>
                    <h3>
                      {bird.name}
                      {bird.isExample ? ' · Beispiel' : ''}
                    </h3>
                    <p className="muted">
                      {weight
                        ? `Letztes Gewicht: ${formatGermanGrams(weight.grams)} am ${formatGermanDate(weight.date)}`
                        : 'Noch kein Gewicht eingetragen.'}
                      {savedBirdId === bird.id ? ' · Gespeichert' : ''}
                    </p>
                  </div>
                </div>
                <div className="bird-overview-actions">
                  <Link className="btn ghost compact-btn" to={`/vogel/${bird.id}`}>
                    Profil öffnen
                  </Link>
                  <QuickWeigh
                    birdId={bird.id}
                    birdName={bird.name}
                    onSaved={() => setSavedBirdId(bird.id)}
                    onSavedReset={() => setSavedBirdId('')}
                  />
                </div>
              </article>
            )
          })}
          {realBirdCount(birds) > 0 && realBirdCount(birds) < 2 ? (
            <p className="pair-note">
              Wellensittiche gehören mindestens zu zweit. Einzelhaltung ist nicht
              artgerecht. Ein Partner gibt Nähe, Ansprache und Sicherheit.
            </p>
          ) : null}
          {!showOnboarding ? (
            <Link className="btn ghost" to="/vogel/neu">
              Vogel hinzufügen
            </Link>
          ) : null}
        </section>
      ) : null}

      {lastExercise ? (
        <Link className="card continue-card" to={lastExercise.path}>
          <strong>Letzte Übung fortsetzen</strong>
          <span>{lastExercise.title}</span>
        </Link>
      ) : null}

      {birds.map((bird) => (
        <DiarySection key={`diary-${bird.id}`} bird={bird} collapsible />
      ))}

      <Link className="btn ghost" to="/einstellungen">
        Einstellungen und Sicherung
      </Link>
    </div>
  )
}
