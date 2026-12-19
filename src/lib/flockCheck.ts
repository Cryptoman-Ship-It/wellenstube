import type { FlockCheckItem } from '../types'
import { getDb } from './db'
import { createId } from './ids'

const FLOCK_KEY = 'flockCheck'

export const DEFAULT_FLOCK_ITEMS: FlockCheckItem[] = [
  { id: 'water', label: 'Frisches Wasser' },
  { id: 'food', label: 'Futter prüfen' },
  { id: 'look', label: 'Kurz schauen: alle munter & Kot normal?' },
  { id: 'flight', label: 'Freiflug / Beschäftigung' },
]

export function normalizeFlockItems(value: unknown): FlockCheckItem[] {
  if (!Array.isArray(value) || value.length === 0) {
    return DEFAULT_FLOCK_ITEMS.map((item) => ({ ...item }))
  }

  const items = value
    .map((entry) => {
      if (!entry || typeof entry !== 'object') return null
      const item = entry as Partial<FlockCheckItem>
      const label = typeof item.label === 'string' ? item.label.trim() : ''
      if (!label) return null
      return {
        id: typeof item.id === 'string' && item.id.trim() ? item.id : createId(),
        label,
      }
    })
    .filter((item): item is FlockCheckItem => Boolean(item))

  return items.length > 0 ? items : DEFAULT_FLOCK_ITEMS.map((item) => ({ ...item }))
}

export async function loadFlockItems(): Promise<FlockCheckItem[]> {
  const db = await getDb()
  const saved = await db.get('meta', FLOCK_KEY)
  return normalizeFlockItems(saved)
}

export async function saveFlockItems(items: FlockCheckItem[]): Promise<FlockCheckItem[]> {
  const next = normalizeFlockItems(items)
  const db = await getDb()
  await db.put('meta', next, FLOCK_KEY)
  return next
}

export function createFlockItem(label: string): FlockCheckItem {
  return { id: createId(), label: label.trim() }
}
