import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/useApp'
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
  const { birds, emergency, saveEmergency, storageError } = useApp()
  const [vetName, setVetName] = useState('')
  const [vetPhone, setVetPhone] = useState('')
  const [emergencyPhone, setEmergencyPhone] = useState('')
  const [editing, setEditing] = useState(false)
  const [message, setMessage] = useState('')
  const [adoptPhone, setAdoptPhone] = useState('')
  const [confirmAdopt, setConfirmAdopt] = useState(false)

  const vetHref = telHref(emergency.vetPhone)
  const dutyHref = telHref(emergency.emergencyPhone)
  const realBirds = birds.filter((bird) => !bird.isExample)
  const birdVetChoices = [
    ...new Map(
      realBirds
        .filter((bird) => bird.vetPhone.trim())
        .map((bird) => [
          bird.vetPhone.trim(),
          { phone: bird.vetPhone.trim(), name: bird.vetName.trim(), birdName: bird.name },
        ]),
    ).values(),
  ]

  function openNumbers() {
    setVetName(emergency.vetName)
    setVetPhone(emergency.vetPhone)
    setEmergencyPhone(emergency.emergencyPhone)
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

  async function adoptSelected() {
    const choice = birdVetChoices.find((item) => item.phone === adoptPhone) ?? birdVetChoices[0]
    if (!choice) return
    await saveEmergency({
      vetName: choice.name || emergency.vetName,
      vetPhone: choice.phone,
      emergencyPhone: emergency.emergencyPhone,
    })
    setConfirmAdopt(false)
    setMessage('Die Praxisnummer aus dem Vogelprofil ist jetzt für den Notfall gespeichert.')
  }

  return (
    <div className="stack emergency-screen">
      <div>
        <h2 className="page-title">Notfall</h2>
        <p className="lead">
          Bleib ruhig. Diese Hilfe funktioniert auch ohne Internet und ohne gespeicherten
          Vogel.
        </p>
        {storageError ? (
          <p className="note">
            Die gespeicherten Nummern konnten gerade nicht gelesen werden. Die Erste Hilfe
            unten bleibt trotzdem verfügbar.
          </p>
        ) : null}
      </div>

      <section className="card stack">
        {vetHref ? (
          <a className="btn emergency-call" href={vetHref}>
            Vogelkundige Praxis anrufen
            {emergency.vetName ? ` · ${emergency.vetName}` : ''}
          </a>
        ) : (
          <button type="button" className="btn emergency-call" onClick={() => openNumbers()}>
            Praxisnummer eintragen
          </button>
        )}
        {dutyHref ? (
          <a className="btn emergency-call" href={dutyHref}>
            Tierärztlichen Notdienst anrufen
          </a>
        ) : (
          <button type="button" className="btn emergency-call" onClick={() => openNumbers()}>
            Notdienstnummer eintragen
          </button>
        )}
        {!vetHref || !dutyHref ? (
          <p className="muted">
            Tippe auf einen Knopf, um die Nummer einmal einzutragen. Danach reicht ein Tipp
            zum Anrufen.
          </p>
        ) : null}
      </section>

      {!vetHref && birdVetChoices.length > 0 ? (
        <section className="card stack">
          <h2>Nummer aus einem Vogelprofil</h2>
          <p className="muted">
            In einem Vogelprofil steht schon eine Praxisnummer. Du kannst sie nach einer
            Bestätigung für den Notfall übernehmen.
          </p>
          {birdVetChoices.length > 1 ? (
            <label className="field" htmlFor="adopt-vet-phone">
              <span className="label">Welche Nummer übernehmen?</span>
              <select
                id="adopt-vet-phone"
                value={adoptPhone || birdVetChoices[0]?.phone}
                onChange={(event) => setAdoptPhone(event.target.value)}
              >
                {birdVetChoices.map((choice) => (
                  <option key={choice.phone} value={choice.phone}>
                    {choice.phone}
                    {choice.name ? ` · ${choice.name}` : ''} · {choice.birdName}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <p>
              {birdVetChoices[0]?.phone}
              {birdVetChoices[0]?.name ? ` · ${birdVetChoices[0].name}` : ''}
            </p>
          )}
          {confirmAdopt ? (
            <>
              <p>Diese Nummer als Notfallnummer der Praxis speichern?</p>
              <button type="button" className="btn" onClick={() => void adoptSelected()}>
                Ja, Nummer übernehmen
              </button>
              <button type="button" className="btn ghost" onClick={() => setConfirmAdopt(false)}>
                Abbrechen
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setAdoptPhone(birdVetChoices[0]?.phone ?? '')
                setConfirmAdopt(true)
              }}
            >
              Praxisnummer aus dem Vogelprofil übernehmen
            </button>
          )}
        </section>
      ) : null}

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
        <button
          type="button"
          className="btn ghost"
          onClick={() => {
            if (editing) {
              setEditing(false)
              return
            }
            openNumbers()
          }}
        >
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
