import type { AppSettings, ChecklistState, WeighDay } from '../types'
import { emptyChecklist, normalizeChecklist } from './checklistLogic'
import { getDb } from './db'

const SETTINGS_KEY = 'settings'
const CHECKLIST_KEY = 'checklist'

export const defaultSettings: AppSettings = {
  fontSize: 'normal',
  weighDay: 'aus',
}

const WEIGH_DAYS: WeighDay[] = [
  'aus',
  'montag',
  'dienstag',
  'mittwoch',
  'donnerstag',
  'freitag',
  'samstag',
  'sonntag',
]

export function normalizeSettings(saved: Partial<AppSettings> | undefined): AppSettings {
  return {
    fontSize: saved?.fontSize === 'large' ? 'large' : 'normal',
    weighDay: saved?.weighDay && WEIGH_DAYS.includes(saved.weighDay) ? saved.weighDay : 'aus',
  }
}

export async function loadSettings(): Promise<AppSettings> {
  const db = await getDb()
  const saved = (await db.get('meta', SETTINGS_KEY)) as AppSettings | undefined
  return normalizeSettings(saved)
}

export async function saveSettings(settings: AppSettings): Promise<AppSettings> {
  const next = normalizeSettings(settings)
  const db = await getDb()
  await db.put('meta', next, SETTINGS_KEY)
  return next
}

export async function loadChecklist(now = new Date()): Promise<ChecklistState> {
  const db = await getDb()
  const saved = (await db.get('meta', CHECKLIST_KEY)) as ChecklistState | undefined
  const next = normalizeChecklist(saved, now)
  await db.put('meta', next, CHECKLIST_KEY)
  return next
}

export async function saveChecklist(checklist: ChecklistState): Promise<ChecklistState> {
  const db = await getDb()
  await db.put('meta', checklist, CHECKLIST_KEY)
  return checklist
}

export async function resetChecklistStore(): Promise<ChecklistState> {
  const next = emptyChecklist()
  return saveChecklist(next)
}
