import { Link } from 'react-router-dom'
import { BirdAvatar, BudgieArt } from '../components/BudgieArt'
import { TabHero } from '../components/TabHero'
import { useApp } from '../context/AppContext'
import { createExampleBird, realBirdCount } from '../lib/birds'
import {
  DAILY_CHECKLIST_ITEMS,
  WEEKLY_CHECKLIST_ITEMS,
} from '../lib/checklistLogic'
import { ageFromBirthYear, sexLabel } from '../lib/dates'

export function HomeScreen() {
  const { birds, checklist, upsertBird, toggleCheck } = useApp()

  async function addExample() {
    await upsertBird(createExampleBird())
  }

  return (
    <div className="stack">
      <TabHero
        src="./images/mein-vogel.webp"
        alt="Zwei Wellensittiche sitzen zusammen auf einem Holzast"
      />
      <div>
        <h2 className="page-title">Mein Vogel</h2>
        <p className="lead">Hier siehst du deine Wellensittiche und die Pflege für heute.</p>
      </div>

      {birds.length === 0 ? (
        <section className="card empty-hero stack">
          <BudgieArt />
          <h2>Noch kein Vogel eingetragen</h2>
          <p className="muted">
            Lege deinen Wellensittich an oder probiere zuerst einen Beispiel-Vogel aus.
          </p>
          <Link className="btn" to="/vogel/neu">
            + Vogel hinzufügen
          </Link>
          <button type="button" className="btn secondary" onClick={() => void addExample()}>
            Beispiel-Vogel ausprobieren
          </button>
          <p className="example-banner">Beispiel – jederzeit löschbar.</p>
        </section>
      ) : (
        <section className="stack">
          {birds.map((bird) => (
            <Link key={bird.id} className="bird-card" to={`/vogel/${bird.id}`}>
              <BirdAvatar photoDataUrl={bird.photoDataUrl} name={bird.name} />
              <div>
                <h2>
                  {bird.name}
                  {bird.isExample ? ' · Beispiel' : ''}
                </h2>
                <p className="muted">
                  {sexLabel(bird.sex)}
                  {bird.color ? ` · ${bird.color}` : ''}
                  {ageFromBirthYear(bird.birthYear)
                    ? ` · ${ageFromBirthYear(bird.birthYear)}`
                    : ''}
                </p>
              </div>
            </Link>
          ))}
          {realBirdCount(birds) > 0 && realBirdCount(birds) < 2 ? (
            <p className="pair-note">
              Wellensittiche gehören mindestens zu zweit. Einzelhaltung ist nicht
              artgerecht. Ein Partner gibt Nähe, Ansprache und Sicherheit.
            </p>
          ) : null}
          <Link className="btn" to="/vogel/neu">
            + Vogel hinzufügen
          </Link>
        </section>
      )}

      <section className="card stack">
        <div>
          <h2>Heute</h2>
          <p className="muted">Die Liste beginnt jeden Tag neu. Wiegen gilt für die Woche.</p>
        </div>
        {DAILY_CHECKLIST_ITEMS.map((item) => {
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
        {WEEKLY_CHECKLIST_ITEMS.map((item) => {
          const done = Boolean(checklist?.weekly[item.id])
          return (
            <label key={item.id} className={done ? 'check-row done' : 'check-row'}>
              <input
                type="checkbox"
                checked={done}
                onChange={() => void toggleCheck('weekly', item.id)}
              />
              <span>
                {item.label}
                <span className="muted"> · {item.hint}</span>
              </span>
            </label>
          )
        })}
      </section>

      <Link className="btn ghost" to="/einstellungen">
        Einstellungen
      </Link>
    </div>
  )
}
