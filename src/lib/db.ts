import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type {
  AppSettings,
  Bird,
  ChecklistState,
  EmergencyContacts,
  FlockCheckItem,
  LastExercise,
  ReactionEntry,
} from '../types'

interface WellenstubeDb extends DBSchema {
  birds: {
    key: string
    value: Bird
  }
  meta: {
    key: string
    value:
      | ChecklistState
      | AppSettings
      | EmergencyContacts
      | FlockCheckItem[]
      | LastExercise
      | ReactionEntry[]
      | string
  }
}

const DB_NAME = 'wellenstube'
const DB_VERSION = 1

let dbPromise: Promise<IDBPDatabase<WellenstubeDb>> | null = null

export function getDb(): Promise<IDBPDatabase<WellenstubeDb>> {
  if (!dbPromise) {
    dbPromise = openDB<WellenstubeDb>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('birds')) {
          db.createObjectStore('birds', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('meta')) {
          db.createObjectStore('meta')
        }
      },
    }).catch((error: unknown) => {
      dbPromise = null
      throw error
    })
  }
  return dbPromise
}

export async function closeDb(): Promise<void> {
  if (!dbPromise) return
  const db = await dbPromise
  db.close()
  dbPromise = null
}

export async function resetDatabaseForTests(): Promise<void> {
  await closeDb()
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
    request.onblocked = () => resolve()
  })
}
