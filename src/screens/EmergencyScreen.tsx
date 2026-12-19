import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { realBirdCount } from '../lib/birds'
import { telHref } from '../lib/emergency'

const FIRST_AID = [
  {
    title: 'Teflon / Antihaft-Dämpfe (PTFE)',
    steps: [
      'Sofort frische Luft: Raum wechseln und Fenster öffnen.',
      'Umgehend zum vogelkundigen Tierarzt. Es besteht akute Lebensgefahr.',
    ],
  },
  {
    title: 'Atemnot, Schwanzwippen oder Apathie',
    steps: [
      'Ruhe bewahren, den Vogel warm und zugfrei halten.',
      'In einen dunklen Transportkäfig setzen.',
      'Sofort einen vogelkundigen Tierarzt kontaktieren.',
    ],
  },
  {
    title: 'Blutung / Verletzung / Unfall',
    steps: [
      'Ruhe bewahren und den Vogel vorsichtig sichern.',
      'Nicht durch Hetzen einfangen.',
      'Sofort die vogelkundige Praxis anrufen.',
    ],
  },
  {
    title: 'Vergiftungsverdacht (Pflanze, Avocado, Metall)',
    steps: [
      'Den Stoff sichern oder merken, was aufgenommen wurde.',
      'Kein eigenes Hausmittel geben.',
      'Sofort die vogelkundige Praxis anrufen.',
    ],
  },
]

export function EmergencyScreen() {
  const { birds, emergency, saveEmergency } = useApp()
  const [vetName, setVetName] = useState(emergency.vetName)
  const [vetPhone, setVetPhone] = useState(emergency.vetPhone)
  const [emergencyPhone, setEmergencyPhone] = useState(emergency.emergencyPhone)
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    setVetName(emergency.vetName)
    setVetPhone(emergency.vetPhone)
    setEmergencyPhone(emergency.emergencyPhone)
  }, [emergency])

  const vetHref = telHref(emergency.vetPhone)
  const dutyHref = telHref(emergency.emergencyPhone)
  const realBirds = birds.filter((bird) => !bird.isExample)

  function openNumbers() {
    setEditing(true)
    requestAnimationFrame(() => {
      document.getElementById('emergency-numbers')?.scrollIntoView({ block: 'start' })
    })
  }

  async function onSave() {
    await saveEmergency({ vetName, vetPhone, emergencyPhone })
    setEditing(false)
    setMessage('Die Nummern sind auf diesem Gerät gespeichert.')
  }

  return (
    <div className="stack emergency-screen">
      <div>
        <h2 className="page-title">Notfall</h2>
        <p className="lead">
          Bleib ruhig. Diese Hilfe funktioniert auch ohne Internet und ohne gespeicherten
          Vogel.
        </p>
      </div>

      <section className="card stack">
        {vetHref ? (
          <a className="btn emergency-call" href={vetHref}>
            Vogelkundige Praxis anrufen
            {emergency.vetName ? ` · ${emergency.vetName}` : ''}
          </a>
        ) : (
          <button type="button" className="btn emergency-call" onClick={() => openNumbers()}>
            Vogelkundige Praxis anrufen
          </button>
        )}
        {dutyHref ? (
          <a className="btn emergency-call" href={dutyHref}>
            Tierärztlichen Notdienst anrufen
          </a>
        ) : (
          <button type="button" className="btn emergency-call" onClick={() => openNumbers()}>
            Tierärztlichen Notdienst anrufen
          </button>
        )}
        {!vetHref || !dutyHref ? (
          <p className="muted">
            Tippe auf einen Anruf-Knopf, um die Nummer einmal einzutragen. Danach reicht
            ein Tipp zum Anrufen.
          </p>
        ) : null}
      </section>

      {FIRST_AID.map((card) => (
        <section key={card.title} className="card stack first-aid-card">
          <h2>{card.title}</h2>
          <ol>
            {card.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ))}

      <section className="card stack" id="emergency-numbers">
        <button type="button" className="btn ghost" onClick={() => setEditing((value) => !value)}>
          {editing ? 'Eingabe schließen' : 'Nummern eintragen oder ändern'}
        </button>
        {editing ? (
          <div className="stack">
            <div className="field">
              <label htmlFor="emergency-vet-name">Name der vogelkundigen Praxis</label>
              <input
                id="emergency-vet-name"
                value={vetName}
                onChange={(event) => setVetName(event.target.value)}
                autoComplete="organization"
              />
            </div>
            <div className="field">
              <label htmlFor="emergency-vet-phone">Telefon der vogelkundigen Praxis</label>
              <input
                id="emergency-vet-phone"
                type="tel"
                value={vetPhone}
                onChange={(event) => setVetPhone(event.target.value)}
                autoComplete="tel"
              />
            </div>
            <div className="field">
              <label htmlFor="emergency-duty-phone">Telefon vom tierärztlichen Notdienst</label>
              <input
                id="emergency-duty-phone"
                type="tel"
                value={emergencyPhone}
                onChange={(event) => setEmergencyPhone(event.target.value)}
                autoComplete="tel"
              />
            </div>
            <button type="button" className="btn" onClick={() => void onSave()}>
              Nummern speichern
            </button>
          </div>
        ) : null}
        {message ? <p className="success">{message}</p> : null}
      </section>

      {realBirdCount(birds) > 0 ? (
        <section className="card stack">
          <h2>Steckbrief für den Tierarzt</h2>
          {realBirds.map((bird) => (
            <Link key={bird.id} className="btn ghost" to={`/vogel/${bird.id}/steckbrief`}>
              Steckbrief von {bird.name} öffnen
            </Link>
          ))}
        </section>
      ) : null}

      <Link className="btn ghost" to="/einstellungen">
        Einstellungen
      </Link>
    </div>
  )
}
