export type Sex = 'hahn' | 'henne' | 'unbekannt'

export type FontSize = 'normal' | 'large'

export type WeighDay =
  | 'aus'
  | 'montag'
  | 'dienstag'
  | 'mittwoch'
  | 'donnerstag'
  | 'freitag'
  | 'samstag'
  | 'sonntag'

export type FoodStatus = 'erlaubt' | 'masse' | 'giftig' | 'ungeeignet'

export interface DatedNote {
  id: string
  date: string
  note: string
}

export interface WeightEntry {
  id: string
  date: string
  grams: number
  createdAt?: string
}

export interface Bird {
  id: string
  name: string
  photoDataUrl?: string
  sex: Sex
  color: string
  birthYear: string
  withMeSince: string
  ringNumber: string
  illnesses: DatedNote[]
  likes: string
  dislikes: string
  weights: WeightEntry[]
  vetName: string
  vetPhone: string
  notes: string
  isExample: boolean
  diary?: DiaryEntry[]
  createdAt: string
  updatedAt: string
}

export interface DiaryEntry {
  id: string
  date: string
  text: string
}

export interface ReactionEntry {
  id: string
  birdId: string
  date: string
  exercisePath: string
  exerciseTitle: string
  reaction: 'ruhig' | 'naeher' | 'zurueck'
}

export interface ChecklistState {
  date: string
  week: string
  daily: Record<string, boolean>
  weekly: Record<string, boolean>
}

export interface FlockCheckItem {
  id: string
  label: string
}

export interface LastExercise {
  path: string
  title: string
  kind: 'zaehmen' | 'training'
  birdId?: string
}

export interface AppSettings {
  fontSize: FontSize
  weighDay: WeighDay
}

export interface BackupPayload {
  app: 'Wellenstube'
  version: 1
  exportedAt: string
  birds: Bird[]
  checklist: ChecklistState
  settings: AppSettings
  emergency?: EmergencyContacts
  flockItems?: FlockCheckItem[]
  lastExercise?: LastExercise | null
  reactions?: ReactionEntry[]
  hadEmergencyContacts?: boolean
}

export interface FoodItem {
  id: string
  name: string
  aliases: string[]
  status: FoodStatus
  explanation: string
  tip: string
  summary?: string
  disputed?: string
  uncertaintyNote?: string
  source?: string
  sourceUrl?: string
  lastReviewed?: string
}

export interface GuideSection {
  heading: string
  image: string
  paragraphs: string[]
  bullets?: string[]
  more?: string[]
  disputed?: string
  uncertaintyNote?: string
  source?: string
  sourceUrl?: string
  lastReviewed?: string
}

export interface GuideArticle {
  slug: string
  title: string
  summary: string
  sections: GuideSection[]
  healthCallout?: boolean
  more?: string[]
  disputed?: string
  uncertaintyNote?: string
  source?: string
  sourceUrl?: string
  lastReviewed?: string
}

export interface EmergencyContacts {
  vetName: string
  vetPhone: string
  emergencyPhone: string
}
