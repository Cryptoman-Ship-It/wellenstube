import { beforeEach, describe, expect, it } from 'vitest'
import { resetDatabaseForTests } from '../src/lib/db'
import {
  DEFAULT_FLOCK_ITEMS,
  loadFlockItems,
  normalizeFlockItems,
  saveFlockItems,
} from '../src/lib/flockCheck'
import { loadLastExercise, saveLastExercise } from '../src/lib/lastExercise'
import { normalizeChecklist, toggleChecklistItem } from '../src/lib/checklistLogic'

describe('Gemeinsame Tagespflege', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('startet mit einer Schwarmliste statt einer Liste je Vogel', async () => {
    const items = await loadFlockItems()
    expect(items.map((item) => item.label)).toEqual(DEFAULT_FLOCK_ITEMS.map((item) => item.label))
    expect(items).toHaveLength(4)
  })

  it('speichert eine angepasste Schwarmliste in IndexedDB', async () => {
    const saved = await saveFlockItems([
      { id: 'water', label: 'Frisches Wasser' },
      { id: 'custom-1', label: 'Käfigboden prüfen' },
    ])
    expect(saved).toHaveLength(2)
    expect((await loadFlockItems())[1]?.label).toBe('Käfigboden prüfen')
  })

  it('merkt sich die letzte Übung und setzt Tageshaken nur einmal für den Schwarm', async () => {
    await saveLastExercise({
      path: '/zaehmen/hirse',
      title: 'Hirse aus der Hand',
      kind: 'zaehmen',
    })
    expect((await loadLastExercise())?.title).toBe('Hirse aus der Hand')

    const checked = toggleChecklistItem(normalizeChecklist(undefined), 'daily', 'water')
    expect(checked.daily.water).toBe(true)
    expect(Object.keys(checked.daily)).toHaveLength(1)
  })

  it('fällt bei leerer Anpassung auf die Standardliste zurück', () => {
    expect(normalizeFlockItems([])).toHaveLength(4)
    expect(normalizeFlockItems([{ id: '', label: '  ' }])).toHaveLength(4)
  })
})
