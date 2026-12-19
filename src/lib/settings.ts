import type { AppSettings, ChecklistState } from '../types'
import { emptyChecklist, normalizeChecklist } from './checklistLogic'
import { getDb } from './db'

const SETTINGS_KEY = 'settings'
const CHECKLIST_KEY = 'checklist'

export const defaultSettings: AppSettings = {
  fontSize: 'normal',
}

export async function loadSettings(): Promise<AppSettings> {
  const db = await getDb()
  const saved = (await db.get('meta', SETTINGS_KEY)) as AppSettings | undefined
  if (!saved || (saved.fontSize !== 'normal' && saved.fontSize !== 'large')) {
    return { ...defaultSettings }
  }
  return saved
}

export async function saveSettings(settings: AppSettings): Promise<AppSettings> {
  const db = await getDb()
  await db.put('meta', settings, SETTINGS_KEY)
  return settings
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
