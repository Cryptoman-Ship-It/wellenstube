import type { LastExercise } from '../types'
import { getDb } from './db'

const LAST_EXERCISE_KEY = 'lastExercise'

export function normalizeLastExercise(value: unknown): LastExercise | null {
  if (!value || typeof value !== 'object') return null
  const item = value as Partial<LastExercise>
  if (
    typeof item.path !== 'string' ||
    typeof item.title !== 'string' ||
    (item.kind !== 'zaehmen' && item.kind !== 'training')
  ) {
    return null
  }
  if (!item.path.startsWith('/zaehmen/') && !item.path.startsWith('/training/')) {
    return null
  }
  return {
    path: item.path,
    title: item.title,
    kind: item.kind,
    birdId: typeof item.birdId === 'string' && item.birdId.trim() ? item.birdId : undefined,
  }
}

export async function loadLastExercise(): Promise<LastExercise | null> {
  const db = await getDb()
  return normalizeLastExercise(await db.get('meta', LAST_EXERCISE_KEY))
}

export async function saveLastExercise(exercise: LastExercise): Promise<LastExercise> {
  const next = normalizeLastExercise(exercise)
  if (!next) {
    throw new Error('Diese Übung kann nicht gespeichert werden.')
  }
  const db = await getDb()
  await db.put('meta', next, LAST_EXERCISE_KEY)
  return next
}
