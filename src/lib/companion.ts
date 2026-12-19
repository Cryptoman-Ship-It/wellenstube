import type { Bird, DiaryEntry, ReactionEntry } from '../types'
import { todayIso } from './dates'
import { getDb } from './db'
import { createId } from './ids'
import { saveBird } from './birds'

const REACTIONS_KEY = 'reactions'
const WEIGH_DISMISS_KEY = 'weighPromptDismissed'

export const REACTION_OPTIONS = [
  {
    id: 'ruhig',
    label: 'Blieb ruhig sitzen',
    hint: 'Sehr ruhig! Du kannst beim nächsten Mal denselben Schritt kurz wiederholen.',
  },
  {
    id: 'naeher',
    label: 'Kam ein Stück näher',
    hint: 'Schöner Fortschritt! Bleib entspannt in diesem Tempo.',
  },
  {
    id: 'zurueck',
    label: 'Wich zurück',
    hint: 'Gute Beobachtung — beim nächsten Mal einfach etwas mehr Abstand halten und kürzer üben.',
  },
] as const

export const DIARY_TEMPLATES = [
  'Hirse aus der Hand genommen',
  'Auf den Finger gestiegen',
  'Entspannt gezwitschert',
  'Neues Frischfutter probiert',
  'Gut gewogen',
] as const

export function reactionHint(reaction: ReactionEntry['reaction']): string {
  return REACTION_OPTIONS.find((item) => item.id === reaction)?.hint ?? ''
}

export function reactionLabel(reaction: ReactionEntry['reaction']): string {
  return REACTION_OPTIONS.find((item) => item.id === reaction)?.label ?? reaction
}

export function normalizeReactions(value: unknown): ReactionEntry[] {
  if (!Array.isArray(value)) return []
  return value.filter((entry): entry is ReactionEntry => {
    if (!entry || typeof entry !== 'object') return false
    const item = entry as Partial<ReactionEntry>
    return (
      typeof item.id === 'string' &&
      typeof item.birdId === 'string' &&
      typeof item.date === 'string' &&
      typeof item.exercisePath === 'string' &&
      typeof item.exerciseTitle === 'string' &&
      (item.reaction === 'ruhig' || item.reaction === 'naeher' || item.reaction === 'zurueck')
    )
  })
}

export async function loadReactions(): Promise<ReactionEntry[]> {
  const db = await getDb()
  return normalizeReactions(await db.get('meta', REACTIONS_KEY))
}

export async function saveReactions(reactions: ReactionEntry[]): Promise<ReactionEntry[]> {
  const next = normalizeReactions(reactions)
  const db = await getDb()
  await db.put('meta', next, REACTIONS_KEY)
  return next
}

export async function addReaction(
  entry: Omit<ReactionEntry, 'id' | 'date'> & { date?: string },
): Promise<ReactionEntry[]> {
  const current = await loadReactions()
  const next: ReactionEntry = {
    id: createId(),
    date: entry.date ?? todayIso(),
    birdId: entry.birdId,
    exercisePath: entry.exercisePath,
    exerciseTitle: entry.exerciseTitle,
    reaction: entry.reaction,
  }
  return saveReactions([next, ...current])
}

export function latestReactionForBird(
  reactions: ReactionEntry[],
  birdId: string,
): ReactionEntry | undefined {
  return reactions.find((entry) => entry.birdId === birdId)
}

export function addDiaryEntry(bird: Bird, text: string, date = todayIso()): Bird {
  const entry: DiaryEntry = { id: createId(), date, text: text.trim() }
  return { ...bird, diary: [entry, ...(bird.diary ?? [])] }
}

export function removeDiaryEntry(bird: Bird, id: string): Bird {
  return { ...bird, diary: (bird.diary ?? []).filter((entry) => entry.id !== id) }
}

export async function persistDiaryEntry(bird: Bird, text: string): Promise<Bird> {
  return saveBird(addDiaryEntry(bird, text))
}

export async function persistDiaryDelete(bird: Bird, id: string): Promise<Bird> {
  return saveBird(removeDiaryEntry(bird, id))
}

export async function loadWeighPromptDismissed(): Promise<string> {
  const db = await getDb()
  const saved = await db.get('meta', WEIGH_DISMISS_KEY)
  return typeof saved === 'string' ? saved : ''
}

export async function dismissWeighPrompt(date = todayIso()): Promise<string> {
  const db = await getDb()
  await db.put('meta', date, WEIGH_DISMISS_KEY)
  return date
}

export function weekdayKey(now = new Date()): Exclude<WeighDayName, 'aus'> {
  const map = ['sonntag', 'montag', 'dienstag', 'mittwoch', 'donnerstag', 'freitag', 'samstag'] as const
  return map[now.getDay()] ?? 'sonntag'
}

type WeighDayName =
  | 'aus'
  | 'montag'
  | 'dienstag'
  | 'mittwoch'
  | 'donnerstag'
  | 'freitag'
  | 'samstag'
  | 'sonntag'

export function shouldShowWeighPrompt(options: {
  weighDay: WeighDayName
  dismissedDate: string
  birds: Bird[]
  now?: Date
}): boolean {
  const now = options.now ?? new Date()
  if (options.weighDay === 'aus') return false
  if (weekdayKey(now) !== options.weighDay) return false
  if (options.dismissedDate === todayIso(now)) return false
  const today = todayIso(now)
  return remainingWeighBirds(options.birds, today).length > 0
}

export function remainingWeighBirds(birds: Bird[], today = todayIso()): Bird[] {
  return birds.filter(
    (bird) => !bird.isExample && !bird.weights.some((entry) => entry.date === today),
  )
}

export function weighPromptText(birds: Bird[], today = todayIso()): string {
  const remaining = remainingWeighBirds(birds, today)
  const realCount = birds.filter((bird) => !bird.isExample).length
  if (remaining.length === 0) return ''
  if (remaining.length === realCount) {
    return 'Heute ist dein Wiegetag — möchtest du kurz wiegen?'
  }
  const names = remaining.map((bird) => bird.name)
  if (names.length === 1) return `Heute noch ${names[0]} wiegen`
  if (names.length === 2) return `Heute noch ${names[0]} und ${names[1]} wiegen`
  return `Heute noch ${names.slice(0, -1).join(', ')} und ${names.at(-1)} wiegen`
}

export function diaryTitle(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return 'Tagebuch'
  if (/[szxß]$/i.test(trimmed)) return `${trimmed}’ Tagebuch`
  return `${trimmed}s Tagebuch`
}
