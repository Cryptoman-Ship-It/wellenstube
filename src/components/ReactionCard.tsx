import { useMemo, useState } from 'react'
import { useApp } from '../context/useApp'
import {
  REACTION_OPTIONS,
  addReaction,
  latestReactionForBird,
  reactionHint,
  reactionLabel,
} from '../lib/companion'
import { realBirdCount } from '../lib/birds'
import type { ReactionEntry } from '../types'

export function ReactionCard({
  exercisePath,
  exerciseTitle,
}: {
  exercisePath: string
  exerciseTitle: string
}) {
  const { birds, reactions, lastExercise, rememberExercise, refresh } = useApp()
  const choices = useMemo(() => {
    const real = birds.filter((bird) => !bird.isExample)
    return real.length > 0 ? real : birds
  }, [birds])
  const rememberedId =
    lastExercise?.path === exercisePath &&
    lastExercise.birdId &&
    choices.some((bird) => bird.id === lastExercise.birdId)
      ? lastExercise.birdId
      : ''
  const [birdId, setBirdId] = useState(rememberedId || choices[0]?.id || '')
  const selected = choices.find((bird) => bird.id === birdId) ?? choices[0]
  const latest = selected ? latestReactionForBird(reactions, selected.id) : undefined

  if (!selected) {
    return (
      <section className="card stack">
        <h2>Wie hat dein Vogel heute reagiert?</h2>
        <p className="muted">Lege zuerst einen Vogel an, dann kannst du die Reaktion festhalten.</p>
      </section>
    )
  }

  async function choose(reaction: ReactionEntry['reaction']) {
    if (!selected) return
    await addReaction({
      birdId: selected.id,
      exercisePath,
      exerciseTitle,
      reaction,
    })
    if (lastExercise?.path === exercisePath) {
      await rememberExercise({ ...lastExercise, birdId: selected.id })
    }
    await refresh()
  }

  return (
    <section className="card stack reaction-card">
      <h2>Wie hat {selected.name} heute reagiert?</h2>
      {realBirdCount(birds) > 1 ? (
        <label className="field" htmlFor="reaction-bird">
          <span className="label">Vogel wählen</span>
          <select
            id="reaction-bird"
            value={selected.id}
            onChange={(event) => {
              const nextId = event.target.value
              setBirdId(nextId)
              if (lastExercise?.path === exercisePath) {
                void rememberExercise({ ...lastExercise, birdId: nextId })
              }
            }}
          >
            {choices.map((bird) => (
              <option key={bird.id} value={bird.id}>
                {bird.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <div className="reaction-actions">
        {REACTION_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className="btn ghost"
            onClick={() => void choose(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {latest ? (
        <div className="note stack">
          <p>
            Zuletzt: {reactionLabel(latest.reaction)} bei {latest.exerciseTitle}.
          </p>
          <p>{reactionHint(latest.reaction)}</p>
        </div>
      ) : (
        <p className="muted">Die Frage ist freiwillig. Ein Tipp reicht.</p>
      )}
    </section>
  )
}
