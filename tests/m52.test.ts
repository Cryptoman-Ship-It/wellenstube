import { readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  exportBackup,
  importBackup,
  parseBackup,
  restoreBackup,
  serializeBackup,
  validateBackup,
} from '../src/lib/backup'
import {
  addWeight,
  createEmptyBird,
  getBird,
  listBirds,
  persistWeight,
  saveBird,
  updateWeight,
} from '../src/lib/birds'
import { isValidIsoDate } from '../src/lib/dates'
import { getDb, resetDatabaseForTests } from '../src/lib/db'
import {
  chartPoints,
  latestSortedWeight,
  sortedWeights,
  weightDeltaGrams,
  weightDeltaLabel,
} from '../src/lib/weights'

function walkFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walkFiles(path) : [path]
  })
}

describe('M5.2 technische Stabilisierung', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('ordnet alte Messungen ohne createdAt chronologisch, auch bei kleinerer Zufalls-ID', () => {
    const weights = [
      { id: 'a', date: '2026-12-19', grams: 39 },
      { id: 'z', date: '2026-12-19', grams: 38.5 },
    ]
    expect(sortedWeights(weights).map((entry) => entry.grams)).toEqual([38.5, 39])
    expect(latestSortedWeight(weights)?.grams).toBe(39)
    expect(weightDeltaGrams(weights)).toBe(0.5)
    expect(weightDeltaLabel(weights)).toBe('+0,5 g')
  })

  it('stellt alte Messungen ohne createdAt vor neuere Messungen mit createdAt', () => {
    const weights = [
      {
        id: 'new',
        date: '2026-12-19',
        grams: 40,
        createdAt: '2026-12-19T10:00:00.000Z',
      },
      { id: 'legacy-new', date: '2026-12-19', grams: 39 },
      { id: 'legacy-old', date: '2026-12-19', grams: 38.5 },
    ]
    expect(sortedWeights(weights).map((entry) => entry.grams)).toEqual([38.5, 39, 40])
    expect(latestSortedWeight(weights)?.grams).toBe(40)
    expect(weightDeltaLabel(weights)).toBe('+1 g')
  })

  it('lehnt leere und ungültige Gewichtsdaten zentral ab und exportiert gültige Daten wiederherstellbar', async () => {
    expect(isValidIsoDate('')).toBe(false)
    expect(isValidIsoDate('2026-02-30')).toBe(false)
    expect(isValidIsoDate('invalid')).toBe(false)
    expect(isValidIsoDate('2026-12-19')).toBe(true)

    const bird = createEmptyBird({ name: 'Lotti' })
    expect(() => addWeight(bird, '', 39.5)).toThrow(/Datum/)
    expect(() => addWeight(bird, '2026-02-30', 39.5)).toThrow(/Datum/)
    expect(() => updateWeight({ ...bird, weights: [{ id: 'w1', date: '2026-12-19', grams: 39 }] }, 'w1', '', 40)).toThrow(
      /Datum/,
    )

    const saved = await saveBird(bird)
    await expect(
      saveBird({
        ...saved,
        weights: [{ id: 'bad', date: '', grams: 39.5 }],
      }),
    ).rejects.toThrow(/Datum/)
    expect((await getBird(saved.id))?.weights).toEqual([])

    await persistWeight(saved.id, '2026-12-19', 39.5)
    const exported = await exportBackup()
    const raw = serializeBackup(exported)
    const parsed = validateBackup(raw)
    expect(parsed.birds[0]?.weights[0]?.grams).toBe(39.5)
    await resetDatabaseForTests()
    await restoreBackup(parsed)
    expect((await listBirds())[0]?.weights[0]?.date).toBe('2026-12-19')
    expect(parseBackup(raw).birds[0]?.name).toBe('Lotti')
  })

  it('setzt ein nachgetragenes Datum im Verlauf links vom späteren Messtag', () => {
    const points = chartPoints(
      [
        {
          id: 'later',
          date: '2026-12-18',
          grams: 39,
          createdAt: '2026-12-18T08:00:00.000Z',
        },
        {
          id: 'backdated',
          date: '2026-12-01',
          grams: 38.5,
          createdAt: '2026-12-19T12:00:00.000Z',
        },
      ],
      320,
      180,
    )
    const backdated = points.find((point) => point.entry.id === 'backdated')
    const later = points.find((point) => point.entry.id === 'later')
    expect(backdated && later && backdated.x < later.x).toBe(true)
  })

  it('lehnt doppelte Gewichts-Nummern ab und lässt die Datenbank unverändert', async () => {
    await saveBird(createEmptyBird({ name: 'Bleibt' }))
    const duplicate = {
      app: 'Wellenstube',
      version: 1,
      exportedAt: '2026-12-19T00:00:00.000Z',
      birds: [
        {
          ...createEmptyBird({ id: 'bird-1', name: 'Doppelt' }),
          weights: [
            { id: 'same-weight', date: '2026-12-18', grams: 38.5 },
            { id: 'same-weight', date: '2026-12-19', grams: 39 },
          ],
        },
      ],
      checklist: { date: '2026-12-19', week: '2026-W51', daily: {}, weekly: {} },
      settings: { fontSize: 'normal', weighDay: 'aus' },
    }
    expect(() => parseBackup(JSON.stringify(duplicate))).toThrow(/Gewichts-Nummer/)
    await expect(importBackup(duplicate as never)).rejects.toThrow(/Gewichts-Nummer/)
    expect((await listBirds())[0]?.name).toBe('Bleibt')
  })

  it('hält alle Dateinamen unter src unabhängig von Groß- und Kleinschreibung eindeutig', () => {
    const files = walkFiles(join(process.cwd(), 'src')).map((path) => relative(process.cwd(), path))
    const seen = new Map<string, string>()
    for (const file of files) {
      const key = file.toLowerCase()
      expect(seen.has(key), `${file} kollidiert mit ${seen.get(key)}`).toBe(false)
      seen.set(key, file)
    }
    expect(files.some((file) => file.endsWith('AppProvider.tsx'))).toBe(true)
    expect(files.some((file) => file.endsWith('AppContext.tsx'))).toBe(false)
  })

  it('liest alte IndexedDB-Gewichte ohne createdAt in derselben Reihenfolge', async () => {
    const bird = createEmptyBird({
      name: 'Pico',
      weights: [
        { id: 'a', date: '2026-12-19', grams: 39 },
        { id: 'z', date: '2026-12-19', grams: 38.5 },
      ],
    })
    const db = await getDb()
    await db.put('birds', bird)
    const loaded = await getBird(bird.id)
    expect(latestSortedWeight(loaded?.weights ?? [])?.grams).toBe(39)
    expect(weightDeltaLabel(loaded?.weights ?? [])).toBe('+0,5 g')
  })
})
