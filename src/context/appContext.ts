import { createContext } from 'react'
import type {
  AppSettings,
  Bird,
  ChecklistState,
  EmergencyContacts,
  FlockCheckItem,
  FontSize,
  LastExercise,
  ReactionEntry,
} from '../types'

export interface AppContextValue {
  ready: boolean
  storageError: boolean
  birds: Bird[]
  settings: AppSettings
  checklist: ChecklistState | null
  emergency: EmergencyContacts
  flockItems: FlockCheckItem[]
  lastExercise: LastExercise | null
  reactions: ReactionEntry[]
  weighPromptDismissed: string
  refresh: () => Promise<void>
  upsertBird: (bird: Bird) => Promise<Bird>
  removeBird: (id: string) => Promise<void>
  setFontSize: (fontSize: FontSize) => Promise<void>
  setWeighDay: (weighDay: AppSettings['weighDay']) => Promise<void>
  saveEmergency: (contacts: EmergencyContacts) => Promise<void>
  saveFlock: (items: FlockCheckItem[]) => Promise<void>
  rememberExercise: (exercise: LastExercise) => Promise<void>
  dismissWeighCard: () => Promise<void>
  toggleCheck: (kind: 'daily' | 'weekly', id: string) => Promise<void>
}

export const AppContext = createContext<AppContextValue | null>(null)
