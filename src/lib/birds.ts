import type { Bird, DatedNote, ReactionEntry, Sex, WeightEntry } from '../types'
import { isValidIsoDate, todayIso } from './dates'
import { getDb } from './db'
import { createId } from './ids'
import { latestSortedWeight } from './weights'

export const INVALID_WEIGHT_DATE_MESSAGE = 'Bitte ein gültiges Datum für das Gewicht eintragen.'

function assertValidWeightDate(date: string): void {
  if (!isValidIsoDate(date)) {
    throw new Error(INVALID_WEIGHT_DATE_MESSAGE)
  }
}

function assertBirdWeightDates(bird: Bird): void {
  for (const entry of bird.weights) {
    assertValidWeightDate(entry.date)
  }
}

export function createEmptyBird(partial?: Partial<Bird>): Bird {
  const now = new Date().toISOString()
  return {
    id: createId(),
    name: '',
    sex: 'unbekannt',
    color: '',
    birthYear: '',
    withMeSince: '',
    ringNumber: '',
    illnesses: [],
    likes: '',
    dislikes: '',
    weights: [],
    vetName: '',
    vetPhone: '',
    notes: '',
    isExample: false,
    createdAt: now,
    updatedAt: now,
    ...partial,
  }
}

export function createExampleBird(): Bird {
  const year = new Date().getFullYear()
  return createEmptyBird({
    name: 'Piepsi',
    sex: 'hahn',
    color: 'Gelb-grün mit dunkler Zeichnung',
    birthYear: String(year - 3),
    withMeSince: `${year - 2}-04-12`,
    ringNumber: 'BEISPIEL-123',
    likes: 'Kolbenhirse, Gurke, ruhige Ansprache',
    dislikes: 'Schnelle Hände und laute Musik',
    notes:
      'Das ist ein Beispiel-Vogel zum Ausprobieren. Du kannst ihn jederzeit löschen.',
    vetName: 'Beispiel-Praxis (nicht anrufbar)',
    vetPhone: '',
    illnesses: [
      {
        id: createId(),
        date: `${year - 1}-09-03`,
        note: 'Kurze Mauser, danach wieder munter.',
      },
    ],
    weights: [
      {
        id: createId(),
        date: todayIso(new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)),
        grams: 41,
      },
      { id: createId(), date: todayIso(), grams: 42 },
    ],
    isExample: true,
  })
}

export function validateBirdName(name: string): string | null {
  if (!name.trim()) {
    return 'Bitte gib einen Namen ein. Alles andere darf leer bleiben.'
  }
  return null
}

export async function listBirds(): Promise<Bird[]> {
  const db = await getDb()
  const birds = await db.getAll('birds')
  return birds.sort((a, b) => a.name.localeCompare(b.name, 'de'))
}

export async function getBird(id: string): Promise<Bird | undefined> {
  const db = await getDb()
  return db.get('birds', id)
}

export async function saveBird(bird: Bird): Promise<Bird> {
  const nameError = validateBirdName(bird.name)
  if (nameError) {
    throw new Error(nameError)
  }
  assertBirdWeightDates(bird)
  const next: Bird = {
    ...bird,
    name: bird.name.trim(),
    updatedAt: new Date().toISOString(),
  }
  const db = await getDb()
  await db.put('birds', next)
  return next
}

export async function deleteBird(id: string): Promise<void> {
  const db = await getDb()
  await db.delete('birds', id)
  const saved = await db.get('meta', 'reactions')
  if (Array.isArray(saved)) {
    const next = saved.filter((entry): entry is ReactionEntry => {
      if (!entry || typeof entry !== 'object' || !('birdId' in entry)) return false
      return (entry as ReactionEntry).birdId !== id
    })
    await db.put('meta', next, 'reactions')
  }
}

export async function replaceAllBirds(birds: Bird[]): Promise<void> {
  const db = await getDb()
  const tx = db.transaction('birds', 'readwrite')
  await tx.store.clear()
  for (const bird of birds) {
    await tx.store.put(bird)
  }
  await tx.done
}

export function addIllness(bird: Bird, date: string, note: string): Bird {
  const entry: DatedNote = { id: createId(), date, note: note.trim() }
  return { ...bird, illnesses: [entry, ...bird.illnesses] }
}

export function removeIllness(bird: Bird, id: string): Bird {
  return { ...bird, illnesses: bird.illnesses.filter((item) => item.id !== id) }
}

export function addWeight(bird: Bird, date: string, grams: number): Bird {
  assertValidWeightDate(date)
  const entry: WeightEntry = {
    id: createId(),
    date,
    grams,
    createdAt: new Date().toISOString(),
  }
  return { ...bird, weights: [...bird.weights, entry] }
}

export function removeWeight(bird: Bird, id: string): Bird {
  return { ...bird, weights: bird.weights.filter((item) => item.id !== id) }
}

export function updateWeight(
  bird: Bird,
  id: string,
  date: string,
  grams: number,
): Bird {
  assertValidWeightDate(date)
  const weights = bird.weights.map((item) =>
    item.id === id ? { ...item, date, grams, createdAt: item.createdAt } : item,
  )
  return { ...bird, weights }
}

export function latestWeight(bird: Bird): WeightEntry | undefined {
  return latestSortedWeight(bird.weights)
}

export function realBirdCount(birds: Bird[]): number {
  return birds.filter((bird) => !bird.isExample).length
}

export async function persistWeight(
  birdId: string,
  date: string,
  grams: number,
): Promise<Bird> {
  const bird = await getBird(birdId)
  if (!bird) {
    throw new Error('Dieser Vogel wurde nicht gefunden.')
  }
  return saveBird(addWeight(bird, date, grams))
}

export async function persistWeightUpdate(
  birdId: string,
  weightId: string,
  date: string,
  grams: number,
): Promise<Bird> {
  const bird = await getBird(birdId)
  if (!bird) {
    throw new Error('Dieser Vogel wurde nicht gefunden.')
  }
  return saveBird(updateWeight(bird, weightId, date, grams))
}

export async function persistWeightDelete(birdId: string, weightId: string): Promise<Bird> {
  const bird = await getBird(birdId)
  if (!bird) {
    throw new Error('Dieser Vogel wurde nicht gefunden.')
  }
  return saveBird(removeWeight(bird, weightId))
}

export function isSex(value: string): value is Sex {
  return value === 'hahn' || value === 'henne' || value === 'unbekannt'
}
