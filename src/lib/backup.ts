import type {
  AppSettings,
  BackupPayload,
  Bird,
  ChecklistState,
  DiaryEntry,
  WeightEntry,
} from '../types'
import { listBirds } from './birds'
import { emptyChecklist, normalizeChecklist } from './checklistLogic'
import { loadEmergencyContacts, normalizeEmergencyContacts } from './emergency'
import { loadFlockItems, normalizeFlockItems } from './flockCheck'
import { loadLastExercise, normalizeLastExercise } from './lastExercise'
import { loadReactions, normalizeReactions } from './companion'
import { defaultSettings, loadChecklist, loadSettings, normalizeSettings } from './settings'
import { isValidIsoDate } from './dates'
import { getDb } from './db'
import { createId } from './ids'

export const BACKUP_EXPORT_FAILED_MESSAGE =
  'Die Sicherung konnte nicht erstellt werden. Deine Daten auf diesem Gerät bleiben unverändert.'

export function backupExportErrorMessage(caught: unknown): string {
  if (caught instanceof Error && caught.message.trim()) {
    return caught.message
  }
  return BACKUP_EXPORT_FAILED_MESSAGE
}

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
  const payload: BackupPayload = {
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
    hadEmergencyContacts: true,
  }
  parseBackup(serializeBackup(payload))
  return payload
}

export function serializeBackup(payload: BackupPayload): string {
  return JSON.stringify(payload, null, 2)
}

export function validateBackup(raw: string): BackupPayload {
  return parseBackup(raw)
}

export async function restoreBackup(payload: BackupPayload): Promise<void> {
  await importBackup(payload)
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

  const data = parsed as Partial<BackupPayload> & { birds?: unknown }
  if (data.app !== 'Wellenstube' || data.version !== 1 || !Array.isArray(data.birds)) {
    throw new Error('Diese Datei gehört nicht zu Wellenstube.')
  }

  const birds = data.birds.map(normalizeBird)
  const ids = new Set<string>()
  for (const bird of birds) {
    if (ids.has(bird.id)) {
      throw new Error('In der Sicherung kommt dieselbe Vogel-Nummer zweimal vor. Es wurde nichts geändert.')
    }
    ids.add(bird.id)
  }

  const checklist = normalizeChecklist(
    isChecklist(data.checklist) ? data.checklist : emptyChecklist(),
  )
  const settings = normalizeSettings(isSettings(data.settings) ? data.settings : defaultSettings)
  const hadEmergencyContacts = data.emergency !== undefined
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
    hadEmergencyContacts,
  }
}

export async function importBackup(payload: BackupPayload): Promise<void> {
  const checked = parseBackup(serializeBackup(payload))
  const db = await getDb()
  const tx = db.transaction(['birds', 'meta'], 'readwrite')
  const birdsStore = tx.objectStore('birds')
  const metaStore = tx.objectStore('meta')

  await birdsStore.clear()
  for (const bird of checked.birds) {
    await birdsStore.put(bird)
  }

  await metaStore.put(normalizeChecklist(checked.checklist), 'checklist')
  await metaStore.put(normalizeSettings(checked.settings), 'settings')
  await metaStore.put(normalizeEmergencyContacts(checked.emergency), 'emergency')
  await metaStore.put(normalizeFlockItems(checked.flockItems), 'flockCheck')
  await metaStore.put(normalizeReactions(checked.reactions), 'reactions')

  if (checked.lastExercise) {
    await metaStore.put(checked.lastExercise, 'lastExercise')
  } else {
    await metaStore.delete('lastExercise')
  }

  await tx.done
}

function normalizeBird(value: unknown): Bird {
  if (!value || typeof value !== 'object') {
    throw new Error('In der Sicherung fehlt ein Vogel-Eintrag.')
  }
  const bird = value as Partial<Bird> & { weights?: unknown; diary?: unknown; illnesses?: unknown }
  if (typeof bird.id !== 'string' || !bird.id.trim()) {
    throw new Error('In der Sicherung fehlt eine Vogel-Nummer.')
  }
  if (typeof bird.name !== 'string' || !bird.name.trim()) {
    throw new Error('In der Sicherung fehlt ein Vogelname.')
  }
  if (bird.notes !== undefined && typeof bird.notes !== 'string') {
    throw new Error('In der Sicherung ist eine Notiz ungültig.')
  }
  if (typeof bird.withMeSince === 'string' && bird.withMeSince.trim() && !isValidIsoDate(bird.withMeSince)) {
    throw new Error('In der Sicherung ist ein Datum ungültig. Es wurde nichts geändert.')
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
    illnesses: normalizeIllnesses(bird.illnesses),
    likes: typeof bird.likes === 'string' ? bird.likes : '',
    dislikes: typeof bird.dislikes === 'string' ? bird.dislikes : '',
    weights: normalizeWeights(bird.weights),
    vetName: typeof bird.vetName === 'string' ? bird.vetName : '',
    vetPhone: typeof bird.vetPhone === 'string' ? bird.vetPhone : '',
    notes: typeof bird.notes === 'string' ? bird.notes : '',
    isExample: Boolean(bird.isExample),
    diary: normalizeDiary(bird.diary),
    createdAt: typeof bird.createdAt === 'string' ? bird.createdAt : now,
    updatedAt: typeof bird.updatedAt === 'string' ? bird.updatedAt : now,
  }
}

function normalizeWeights(value: unknown): WeightEntry[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) {
    throw new Error('In der Sicherung sind die Gewichte ungültig. Es wurde nichts geändert.')
  }
  const weights = value.map((entry) => {
    if (!entry || typeof entry !== 'object') {
      throw new Error('In der Sicherung ist ein Gewichtseintrag ungültig. Es wurde nichts geändert.')
    }
    const item = entry as Partial<WeightEntry>
    if (typeof item.date !== 'string' || !isValidIsoDate(item.date)) {
      throw new Error('In der Sicherung ist ein Gewichtsdatum ungültig. Es wurde nichts geändert.')
    }
    if (typeof item.grams !== 'number' || !Number.isFinite(item.grams) || item.grams <= 0) {
      throw new Error('In der Sicherung ist ein Gewicht ungültig. Es wurde nichts geändert.')
    }
    return {
      id: typeof item.id === 'string' && item.id.trim() ? item.id : createId(),
      date: item.date,
      grams: item.grams,
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : undefined,
    }
  })

  const ids = new Set<string>()
  for (const entry of weights) {
    if (ids.has(entry.id)) {
      throw new Error(
        'In der Sicherung kommt dieselbe Gewichts-Nummer bei einem Vogel zweimal vor. Es wurde nichts geändert.',
      )
    }
    ids.add(entry.id)
  }

  return weights
}

function normalizeDiary(value: unknown): DiaryEntry[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) {
    throw new Error('In der Sicherung ist ein Tagebuch ungültig. Es wurde nichts geändert.')
  }
  return value.map((entry) => {
    if (!entry || typeof entry !== 'object') {
      throw new Error('In der Sicherung ist ein Tagebucheintrag ungültig. Es wurde nichts geändert.')
    }
    const item = entry as Partial<DiaryEntry>
    if (typeof item.id !== 'string' || typeof item.date !== 'string' || !isValidIsoDate(item.date)) {
      throw new Error('In der Sicherung ist ein Tagebuchdatum ungültig. Es wurde nichts geändert.')
    }
    if (typeof item.text !== 'string' || !item.text.trim()) {
      throw new Error('In der Sicherung ist ein Tagebuchtext ungültig. Es wurde nichts geändert.')
    }
    return { id: item.id, date: item.date, text: item.text.trim() }
  })
}

function normalizeIllnesses(value: unknown): Bird['illnesses'] {
  if (value === undefined) return []
  if (!Array.isArray(value)) {
    throw new Error('In der Sicherung ist ein Krankheitseintrag ungültig.')
  }
  return value.map((entry) => {
    if (!entry || typeof entry !== 'object') {
      throw new Error('In der Sicherung ist ein Krankheitseintrag ungültig.')
    }
    const item = entry as { id?: unknown; date?: unknown; note?: unknown }
    if (typeof item.date !== 'string' || !isValidIsoDate(item.date) || typeof item.note !== 'string') {
      throw new Error('In der Sicherung ist ein Krankheitseintrag ungültig.')
    }
    return {
      id: typeof item.id === 'string' && item.id ? item.id : createId(),
      date: item.date,
      note: item.note,
    }
  })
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
