import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { BirdAvatar } from '../components/BudgieArt'
import { useApp } from '../context/useApp'
import { latestWeight } from '../lib/birds'
import { sortedWeights, weightDeltaLabel } from '../lib/weights'
import { formatGermanGrams } from '../lib/weightInput'
import { ageFromBirthYear, formatGermanDate, sexLabel } from '../lib/dates'
import { shareOrCopyText } from '../lib/share'
import type { Bird } from '../types'

function sheetText(bird: Bird): string {
  const weight = latestWeight(bird)
  const lines = [
    'Steckbrief für den Tierarzt',
    `Name: ${bird.name}`,
    `Geschlecht: ${sexLabel(bird.sex)}`,
    bird.color ? `Farbe / Zeichnung: ${bird.color}` : '',
    bird.birthYear
      ? `Geburtsjahr: ${bird.birthYear}${ageFromBirthYear(bird.birthYear) ? ` (${ageFromBirthYear(bird.birthYear)})` : ''}`
      : '',
    bird.ringNumber ? `Ringnummer: ${bird.ringNumber}` : '',
    weight ? `Letztes Gewicht: ${formatGermanGrams(weight.grams)} am ${formatGermanDate(weight.date)}` : '',
    bird.weights.length
      ? `Gewichtsverlauf: ${sortedWeights(bird.weights)
          .map((item) => `${formatGermanDate(item.date)}: ${formatGermanGrams(item.grams)}`)
          .join(', ')}`
      : '',
    bird.illnesses.length
      ? `Krankheiten & Besonderheiten: ${bird.illnesses
          .map((item) => `${formatGermanDate(item.date)}: ${item.note}`)
          .join('; ')}`
      : '',
    bird.notes ? `Notizen: ${bird.notes}` : '',
    bird.vetName ? `Tierarzt: ${bird.vetName}` : '',
    bird.vetPhone ? `Telefon: ${bird.vetPhone}` : '',
  ]
  return lines.filter(Boolean).join('\n')
}

export function VetSheetScreen() {
  const { id } = useParams()
  const { birds } = useApp()
  const bird = birds.find((item) => item.id === id)
  const [message, setMessage] = useState('')

  if (!bird) {
    return (
      <div>
        <BackButton fallback="/" />
        <p>Dieser Vogel wurde nicht gefunden.</p>
      </div>
    )
  }

  const weight = latestWeight(bird)

  return (
    <div className="stack print-sheet">
      <BackButton fallback={`/vogel/${bird.id}`} />
      <h2 className="page-title">Steckbrief für den Tierarzt</h2>
      <p className="lead no-print">
        Diese Übersicht kannst du ausdrucken, als PDF speichern oder als Text teilen.
      </p>

      <section className="card stack">
        <div className="section-head" style={{ justifyContent: 'flex-start' }}>
          <BirdAvatar photoDataUrl={bird.photoDataUrl} name={bird.name} />
          <div>
            <h2>{bird.name}</h2>
            <p>{sexLabel(bird.sex)}</p>
          </div>
        </div>
        <p>Alter: {ageFromBirthYear(bird.birthYear) || bird.birthYear || 'nicht angegeben'}</p>
        <p>Ringnummer: {bird.ringNumber || 'nicht angegeben'}</p>
        <p>
          Letztes Gewicht:{' '}
          {weight ? `${formatGermanGrams(weight.grams)} am ${formatGermanDate(weight.date)}` : 'nicht angegeben'}
        </p>
      </section>

      <section className="card stack">
        <h2>Gewichtsverlauf</h2>
        {bird.weights.length === 0 ? (
          <p>Keine Einträge.</p>
        ) : (
          sortedWeights(bird.weights).map((item) => (
            <p key={item.id}>
              {formatGermanDate(item.date)}: {formatGermanGrams(item.grams)}
            </p>
          ))
        )}
        {bird.weights.length > 1 ? <p>Letzte Veränderung: {weightDeltaLabel(bird.weights)}</p> : null}
      </section>

      <section className="card stack">
        <h2>Krankheiten & Notizen</h2>
        {bird.illnesses.length === 0 ? <p>Keine Krankheitseinträge.</p> : null}
        {bird.illnesses.map((item) => (
          <p key={item.id}>
            {formatGermanDate(item.date)}: {item.note}
          </p>
        ))}
        <p>{bird.notes || 'Keine weiteren Notizen.'}</p>
      </section>

      <section className="card stack">
        <h2>Tierarzt</h2>
        <p>Bitte einen vogelkundigen Fachtierarzt aufsuchen.</p>
        {bird.isExample ? (
          <>
            <p>Beispiel-Praxis (nicht anrufbar)</p>
            <p>keine Telefonnummer</p>
          </>
        ) : (
          <>
            <p>{bird.vetName || 'nicht angegeben'}</p>
            <p>{bird.vetPhone || 'keine Telefonnummer'}</p>
          </>
        )}
      </section>

      <div className="stack no-print">
        <button type="button" className="btn" onClick={() => window.print()}>
          Drucken / Als PDF speichern
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            void shareOrCopyText(`Steckbrief für den Tierarzt: ${bird.name}`, sheetText(bird))
              .then((result) => {
                setMessage(
                  result === 'copied'
                    ? 'Der Text wurde kopiert.'
                    : 'Der Steckbrief wurde zum Teilen geöffnet.',
                )
              })
              .catch(() => {
                setMessage('Teilen hat gerade nicht geklappt. Du kannst den Text markieren.')
              })
          }}
        >
          Text teilen / kopieren
        </button>
        {message ? <p className="success">{message}</p> : null}
      </div>
    </div>
  )
}
