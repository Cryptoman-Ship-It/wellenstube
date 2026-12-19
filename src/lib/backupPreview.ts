import type { BackupPayload } from '../types'
import { formatGermanDate } from './dates'

export interface BackupPreview {
  birdCount: number
  birdNames: string[]
  photoCount: number
  weightCount: number
  diaryCount: number
  exportedAtLabel: string
  missingEmergencyContacts: boolean
}

export function previewBackup(payload: BackupPayload): BackupPreview {
  const diaryCount =
    payload.birds.reduce((sum, bird) => sum + (bird.diary?.length ?? 0), 0) +
    (payload.lastExercise ? 1 : 0) +
    (payload.reactions?.length ?? 0)

  const exported = payload.exportedAt.slice(0, 10)
  return {
    birdCount: payload.birds.length,
    birdNames: payload.birds.map((bird) => bird.name),
    photoCount: payload.birds.filter((bird) => Boolean(bird.photoDataUrl)).length,
    weightCount: payload.birds.reduce((sum, bird) => sum + bird.weights.length, 0),
    diaryCount,
    exportedAtLabel: formatGermanDate(exported) || payload.exportedAt,
    missingEmergencyContacts: payload.hadEmergencyContacts === false,
  }
}
