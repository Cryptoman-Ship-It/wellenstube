import { beforeEach, describe, expect, it } from 'vitest'
import {
  BACKUP_EXPORT_FAILED_MESSAGE,
  backupExportErrorMessage,
  exportBackup,
  restoreBackup,
  serializeBackup,
  validateBackup,
} from '../src/lib/backup'
import {
  addIllness,
  addWeight,
  createEmptyBird,
  getBird,
  persistWeightUpdate,
  saveBird,
  updateIllness,
  updateWeight,
} from '../src/lib/birds'
import { getDb, resetDatabaseForTests } from '../src/lib/db'
import {
  buildWeightChartPoints,
  latestSortedWeight,
  weightDeltaLabel,
  weightsInRange,
} from '../src/lib/weights'

describe('M5.2.1 letzte technische Randfälle', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('lehnt leere und ungültige Krankheitsdaten ab und fängt Exportfehler ab', async () => {
    const bird = createEmptyBird({ name: 'Lotti' })
    expect(() => addIllness(bird, '', 'Kurze Mauser')).toThrow(/Datum/)
    expect(() => addIllness(bird, '2026-02-30', 'Kurze Mauser')).toThrow(/Datum/)
    expect(() => addIllness(bird, 'invalid', 'Kurze Mauser')).toThrow(/Datum/)

    const saved = await saveBird(bird)
    await expect(
      saveBird({
        ...saved,
        illnesses: [{ id: 'note-1', date: '', note: 'Ohne Datum' }],
      }),
    ).rejects.toThrow(/Datum/)
    expect((await getBird(saved.id))?.illnesses).toEqual([])

    const db = await getDb()
    await db.put('birds', {
      ...saved,
      illnesses: [{ id: 'legacy-note', date: '', note: 'Altes Datum fehlt' }],
    })
    await expect(exportBackup()).rejects.toThrow(/Krankheitseintrag|Datum/)
    expect(backupExportErrorMessage(new Error('Die Sicherung konnte nicht erstellt werden.'))).toMatch(
      /Sicherung/,
    )
    expect(backupExportErrorMessage('kaputt')).toBe(BACKUP_EXPORT_FAILED_MESSAGE)

    const loaded = await getBird(saved.id)
    expect(loaded?.illnesses[0]?.date).toBe('')
    const repaired = updateIllness(loaded!, 'legacy-note', '2026-12-19', 'Altes Datum fehlt')
    await saveBird(repaired)
    const exported = await exportBackup()
    expect(exported.birds[0]?.illnesses[0]?.date).toBe('2026-12-19')
  })

  it('behält bei alten Messungen ohne createdAt die Reihenfolge 38,5 dann 39,0 im Verlauf', () => {
    const weights = [
      { id: 'a', date: '2026-12-19', grams: 39 },
      { id: 'z', date: '2026-12-19', grams: 38.5 },
    ]
    const now = new Date('2026-12-20T12:00:00')
    const once = weightsInRange(weights, '4w', now)
    expect(once.map((entry) => entry.grams)).toEqual([38.5, 39])

    const points = buildWeightChartPoints(weights, 320, 148, '4w', now)
    expect(points.map((point) => point.entry.grams)).toEqual([38.5, 39])
    expect(points[0]!.x).toBeLessThan(points[1]!.x)
    expect(latestSortedWeight(weights)?.grams).toBe(39)
    expect(weightDeltaLabel(weights)).toBe('+0,5 g')
  })

  it('lässt zwei alte Gewichtseinträge mit kaputtem Datum nacheinander reparieren', async () => {
    const bird = createEmptyBird({
      name: 'Pico',
      weights: [
        { id: 'broken-1', date: '', grams: 38.5 },
        { id: 'broken-2', date: 'invalid', grams: 39 },
      ],
    })
    const db = await getDb()
    await db.put('birds', bird)

    expect(() => updateWeight(bird, 'broken-1', '', 38.5)).toThrow(/Datum/)
    expect(() => addWeight(bird, '', 40)).toThrow(/Datum/)

    const firstFixed = await persistWeightUpdate(bird.id, 'broken-1', '2026-12-18', 38.5)
    expect(firstFixed.weights.find((entry) => entry.id === 'broken-1')?.date).toBe('2026-12-18')
    expect(firstFixed.weights.find((entry) => entry.id === 'broken-2')?.date).toBe('invalid')

    const secondFixed = await persistWeightUpdate(bird.id, 'broken-2', '2026-12-19', 39)
    expect(secondFixed.weights.every((entry) => entry.date.startsWith('2026-12-'))).toBe(true)

    const exported = await exportBackup()
    const parsed = validateBackup(serializeBackup(exported))
    expect(parsed.birds[0]?.weights).toHaveLength(2)
    await resetDatabaseForTests()
    await restoreBackup(parsed)
    expect((await getBird(bird.id))?.weights.map((entry) => entry.date).sort()).toEqual([
      '2026-12-18',
      '2026-12-19',
    ])
  })

  it('blendet zukünftige Messungen in 4 Wochen und 3 Monaten aus', () => {
    const now = new Date('2026-12-20T12:00:00')
    const weights = [
      { id: 'past', date: '2026-12-18', grams: 38.5 },
      { id: 'today', date: '2026-12-20', grams: 39 },
      { id: 'future', date: '2027-12-15', grams: 41 },
    ]
    expect(weightsInRange(weights, '4w', now).map((entry) => entry.id)).toEqual(['past', 'today'])
    expect(weightsInRange(weights, '3m', now).map((entry) => entry.id)).toEqual(['past', 'today'])
  })
})
