import { beforeEach, describe, expect, it } from 'vitest'
import { exportBackup, parseBackup, serializeBackup } from '../src/lib/backup'
import { previewBackup } from '../src/lib/backupPreview'
import {
  addWeight,
  createEmptyBird,
  persistWeight,
  persistWeightDelete,
  persistWeightUpdate,
  saveBird,
  getBird,
} from '../src/lib/birds'
import { resetDatabaseForTests } from '../src/lib/db'
import {
  chartPoints,
  weightDeltaLabel,
  weightsInRange,
} from '../src/lib/weights'

describe('Gewicht und Sicherung', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('berechnet die neutrale Veränderung in Gramm', () => {
    let bird = createEmptyBird({ name: 'Nori' })
    bird = addWeight(bird, '2026-12-10', 41)
    bird = addWeight(bird, '2026-12-17', 42)
    expect(weightDeltaLabel(bird.weights)).toBe('+1 g')

    bird = addWeight(bird, '2026-12-18', 40)
    expect(weightDeltaLabel(bird.weights)).toBe('-2 g')

    bird = addWeight(bird, '2026-12-19', 40)
    expect(weightDeltaLabel(bird.weights)).toBe('gleich geblieben')
  })

  it('filtert den Verlauf auf 4 Wochen und zeichnet auch einen einzelnen Punkt', () => {
    const now = new Date('2026-12-19T12:00:00')
    const weights = [
      { id: 'a', date: '2026-10-01', grams: 40 },
      { id: 'b', date: '2026-12-01', grams: 41 },
      { id: 'c', date: '2026-12-18', grams: 42 },
    ]
    expect(weightsInRange(weights, '4w', now).map((item) => item.id)).toEqual(['b', 'c'])
    expect(weightsInRange(weights, '3m', now)).toHaveLength(3)
    expect(chartPoints([], 320, 180)).toEqual([])
    expect(chartPoints([{ id: 'one', date: '2026-12-19', grams: 42 }], 320, 180)).toHaveLength(1)
  })

  it('ändert und löscht einzelne Gewichtseinträge sofort', async () => {
    const created = await saveBird(createEmptyBird({ name: 'Kiki' }))
    const withWeight = await persistWeight(created.id, '2026-12-19', 420)
    const weightId = withWeight.weights[0]?.id ?? ''
    const fixed = await persistWeightUpdate(created.id, weightId, '2026-12-19', 42)
    expect(fixed.weights[0]?.grams).toBe(42)
    await persistWeightDelete(created.id, weightId)
    expect((await getBird(created.id))?.weights).toHaveLength(0)
  })

  it('zeigt eine Import-Vorschau ohne stilles Überschreiben', async () => {
    await saveBird(
      createEmptyBird({
        name: 'Sunny',
        photoDataUrl: 'data:image/png;base64,abc',
        weights: [{ id: 'w1', date: '2026-12-19', grams: 39 }],
      }),
    )
    const preview = previewBackup(parseBackup(serializeBackup(await exportBackup())))
    expect(preview.birdCount).toBe(1)
    expect(preview.birdNames).toEqual(['Sunny'])
    expect(preview.photoCount).toBe(1)
    expect(preview.weightCount).toBe(1)
    expect(preview.exportedAtLabel).toMatch(/\d{2}\.\d{2}\.\d{4}/)
  })
})
