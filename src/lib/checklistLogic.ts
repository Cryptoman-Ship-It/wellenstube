import type { ChecklistState } from '../types'
import { isoWeekKey, todayIso } from './dates'

export const DAILY_CHECKLIST_ITEMS = [
  { id: 'water', label: 'Frisches Wasser' },
  { id: 'food', label: 'Frisches Futter' },
  { id: 'health', label: 'Kurzer Gesundheits-Check' },
  { id: 'flight', label: 'Freiflug & Beschäftigung' },
  { id: 'bath', label: 'Bademöglichkeit anbieten' },
  { id: 'stations', label: 'Futter und Wasser für jeden Vogel' },
] as const

export const WEEKLY_CHECKLIST_ITEMS = [
  { id: 'weigh', label: 'Wiegen', hint: 'Einmal in der Woche' },
] as const

export function emptyChecklist(now = new Date()): ChecklistState {
  return {
    date: todayIso(now),
    week: isoWeekKey(now),
    daily: {},
    weekly: {},
  }
}

export function normalizeChecklist(
  saved: ChecklistState | undefined,
  now = new Date(),
): ChecklistState {
  const date = todayIso(now)
  const week = isoWeekKey(now)
  if (!saved) {
    return emptyChecklist(now)
  }

  return {
    date,
    week,
    daily: saved.date === date ? { ...saved.daily } : {},
    weekly: saved.week === week ? { ...saved.weekly } : {},
  }
}

export function toggleChecklistItem(
  state: ChecklistState,
  kind: 'daily' | 'weekly',
  id: string,
): ChecklistState {
  const bucket = { ...state[kind] }
  bucket[id] = !bucket[id]
  return { ...state, [kind]: bucket }
}
