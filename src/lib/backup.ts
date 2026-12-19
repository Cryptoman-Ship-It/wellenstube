import type { AppSettings, BackupPayload, Bird, ChecklistState } from '../types'
import { listBirds, replaceAllBirds } from './birds'
import { emptyChecklist, normalizeChecklist } from './checklistLogic'
import {
  loadEmergencyContacts,
  normalizeEmergencyContacts,
  saveEmergencyContacts,
} from './emergency'
import { loadFlockItems, normalizeFlockItems, saveFlockItems } from './flockCheck'
import { loadLastExercise, normalizeLastExercise, saveLastExercise } from './lastExercise'
import { loadReactions, normalizeReactions, saveReactions } from './companion'
import { defaultSettings, loadChecklist, loadSettings, normalizeSettings, saveChecklist, saveSettings } from './settings'

export async function exportBackup(): Promise<BackupPayload> {
  const [birds, checklist, settings, emergency, flockItems, lastExercise, reactions] =
    await Promise.all([
      listBirds(),
      loadChecklist(),
      loadSettings(),
      loadEmergencyContacts(),
      loadFlockItems(),
      loadLastExercise(),
      loadReactions(),
    ])
  return {
    app: 'Wellenstube',
    version: 1,
    exportedAt: new Date().toISOString(),
    birds,
    checklist,
    settings,
    emergency,
    flockItems,
    lastExercise,
    reactions,
  }
}

export function serializeBackup(payload: BackupPayload): string {
  return JSON.stringify(payload, null, 2)
}

export function parseBackup(raw: string): BackupPayload {
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('Die Datei ist keine gültige Sicherung.')
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Die Datei ist keine gültige Sicherung.')
  }

  const data = parsed as Partial<BackupPayload>
  if (data.app !== 'Wellenstube' || data.version !== 1 || !Array.isArray(data.birds)) {
    throw new Error('Diese Datei gehört nicht zu Wellenstube.')
  }

  const birds = data.birds.map(normalizeBird)
  const checklist = normalizeChecklist(
    isChecklist(data.checklist) ? data.checklist : emptyChecklist(),
  )
  const settings = normalizeSettings(isSettings(data.settings) ? data.settings : defaultSettings)
  const emergency = normalizeEmergencyContacts(data.emergency)
  const flockItems = normalizeFlockItems(data.flockItems)
  const lastExercise = normalizeLastExercise(data.lastExercise)
  const reactions = normalizeReactions(data.reactions)

  return {
    app: 'Wellenstube',
    version: 1,
    exportedAt: typeof data.exportedAt === 'string' ? data.exportedAt : new Date().toISOString(),
    birds,
    checklist,
    settings,
    emergency,
    flockItems,
    lastExercise,
    reactions,
  }
}

export async function importBackup(payload: BackupPayload): Promise<void> {
  await replaceAllBirds(payload.birds)
  await saveChecklist(normalizeChecklist(payload.checklist))
  await saveSettings(payload.settings)
  await saveEmergencyContacts(normalizeEmergencyContacts(payload.emergency))
  await saveFlockItems(normalizeFlockItems(payload.flockItems))
  if (payload.lastExercise) {
    await saveLastExercise(payload.lastExercise)
  }
  await saveReactions(normalizeReactions(payload.reactions))
}

function normalizeBird(value: unknown): Bird {
  if (!value || typeof value !== 'object') {
    throw new Error('In der Sicherung fehlt ein Vogel-Eintrag.')
  }
  const bird = value as Partial<Bird>
  if (typeof bird.id !== 'string' || typeof bird.name !== 'string' || !bird.name.trim()) {
    throw new Error('In der Sicherung fehlt ein Vogelname.')
  }
  const now = new Date().toISOString()
  return {
    id: bird.id,
    name: bird.name.trim(),
    photoDataUrl: typeof bird.photoDataUrl === 'string' ? bird.photoDataUrl : undefined,
    sex: bird.sex === 'hahn' || bird.sex === 'henne' ? bird.sex : 'unbekannt',
    color: typeof bird.color === 'string' ? bird.color : '',
    birthYear: typeof bird.birthYear === 'string' ? bird.birthYear : '',
    withMeSince: typeof bird.withMeSince === 'string' ? bird.withMeSince : '',
    ringNumber: typeof bird.ringNumber === 'string' ? bird.ringNumber : '',
    illnesses: Array.isArray(bird.illnesses) ? bird.illnesses : [],
    likes: typeof bird.likes === 'string' ? bird.likes : '',
    dislikes: typeof bird.dislikes === 'string' ? bird.dislikes : '',
    weights: Array.isArray(bird.weights) ? bird.weights : [],
    vetName: typeof bird.vetName === 'string' ? bird.vetName : '',
    vetPhone: typeof bird.vetPhone === 'string' ? bird.vetPhone : '',
    notes: typeof bird.notes === 'string' ? bird.notes : '',
    isExample: Boolean(bird.isExample),
    diary: Array.isArray(bird.diary) ? bird.diary : [],
    createdAt: typeof bird.createdAt === 'string' ? bird.createdAt : now,
    updatedAt: typeof bird.updatedAt === 'string' ? bird.updatedAt : now,
  }
}

function isChecklist(value: unknown): value is ChecklistState {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<ChecklistState>
  return typeof item.date === 'string' && typeof item.week === 'string'
}

function isSettings(value: unknown): value is AppSettings {
  if (!value || typeof value !== 'object') return false
  const item = value as Partial<AppSettings>
  return item.fontSize === 'normal' || item.fontSize === 'large'
}
