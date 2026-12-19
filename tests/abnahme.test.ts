import { beforeEach, describe, expect, it } from 'vitest'
import { exportBackup, importBackup, parseBackup } from '../src/lib/backup'
import { previewBackup } from '../src/lib/backupPreview'
import {
  createEmptyBird,
  deleteBird,
  getBird,
  listBirds,
  saveBird,
} from '../src/lib/birds'
import {
  addReaction,
  loadReactions,
  shouldShowWeighPrompt,
  weighPromptText,
} from '../src/lib/companion'
import { resetDatabaseForTests } from '../src/lib/db'
import { loadLastExercise, saveLastExercise } from '../src/lib/lastExercise'
import { parseWeightGrams } from '../src/lib/weightInput'
import { weightDeltaGrams, weightDeltaLabel } from '../src/lib/weights'

describe('M5.1 Abnahme', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('ordnet Messungen am selben Tag nach createdAt, nicht nach der Zufalls-ID', () => {
    const weights = [
      {
        id: 'zzz',
        date: '2026-12-19',
        grams: 38.5,
        createdAt: '2026-12-19T08:00:00.000Z',
      },
      {
        id: 'aaa',
        date: '2026-12-19',
        grams: 39,
        createdAt: '2026-12-19T09:00:00.000Z',
      },
    ]
    expect(weightDeltaGrams(weights)).toBe(0.5)
    expect(weightDeltaLabel(weights)).toBe('+0,5 g')
  })

  it('zeigt den Wiegetag weiter, wenn nur der erste von zwei Vögeln gewogen ist', () => {
    const saturday = new Date('2026-12-19T10:00:00')
    const lotti = createEmptyBird({
      name: 'Lotti',
      weights: [{ id: 'w1', date: '2026-12-19', grams: 40, createdAt: '2026-12-19T08:00:00.000Z' }],
    })
    const pico = createEmptyBird({ name: 'Pico' })
    expect(
      shouldShowWeighPrompt({
        weighDay: 'samstag',
        dismissedDate: '',
        birds: [lotti, pico],
        now: saturday,
      }),
    ).toBe(true)
    expect(weighPromptText([lotti, pico], '2026-12-19')).toBe('Heute noch Pico wiegen')
  })

  it('löscht eine alte letzte Übung, wenn die Sicherung sie nicht enthält', async () => {
    await saveBird(createEmptyBird({ name: 'Sunny' }))
    await saveLastExercise({
      path: '/zaehmen/hirse',
      title: 'Hirse aus der Hand',
      kind: 'zaehmen',
      birdId: 'bird-1',
    })
    const legacy = {
      app: 'Wellenstube',
      version: 1,
      exportedAt: '2026-01-01T00:00:00.000Z',
      birds: [createEmptyBird({ id: 'legacy-1', name: 'Mika', weights: [{ id: 'w1', date: '2026-01-01', grams: 41 }] })],
      checklist: { date: '2026-01-01', week: '2026-W01', daily: {}, weekly: {} },
      settings: { fontSize: 'normal', weighDay: 'aus' },
    }
    await importBackup(parseBackup(JSON.stringify(legacy)))
    expect(await loadLastExercise()).toBeNull()
  })

  it('lehnt doppelte Vogel-Nummern ab und lässt die Datenbank unverändert', async () => {
    await saveBird(createEmptyBird({ name: 'Bleibt' }))
    const duplicate = {
      app: 'Wellenstube',
      version: 1,
      exportedAt: '2026-12-19T00:00:00.000Z',
      birds: [
        createEmptyBird({ id: 'same', name: 'Eins' }),
        createEmptyBird({ id: 'same', name: 'Zwei' }),
      ],
      checklist: { date: '2026-12-19', week: '2026-W51', daily: {}, weekly: {} },
      settings: { fontSize: 'normal', weighDay: 'aus' },
    }
    expect(() => parseBackup(JSON.stringify(duplicate))).toThrow(/zweimal/)
    await expect(importBackup(duplicate as never)).rejects.toThrow(/zweimal/)
    expect((await listBirds())[0]?.name).toBe('Bleibt')
  })

  it('lehnt ungültige Gewichte ab und lässt die Datenbank unverändert', async () => {
    await saveBird(createEmptyBird({ name: 'Bleibt' }))
    const broken = {
      app: 'Wellenstube',
      version: 1,
      exportedAt: '2026-12-19T00:00:00.000Z',
      birds: [
        {
          ...createEmptyBird({ id: 'bad', name: 'Kaputt' }),
          weights: [null],
        },
      ],
      checklist: { date: '2026-12-19', week: '2026-W51', daily: {}, weekly: {} },
      settings: { fontSize: 'normal', weighDay: 'aus' },
    }
    expect(() => parseBackup(JSON.stringify(broken))).toThrow(/Gewicht/)
    await expect(importBackup(broken as never)).rejects.toThrow(/Gewicht/)
    const zero = {
      ...broken,
      birds: [
        {
          ...createEmptyBird({ id: 'zero', name: 'Null' }),
          weights: [{ id: 'w0', date: '2026-12-19', grams: 0 }],
        },
      ],
    }
    expect(() => parseBackup(JSON.stringify(zero))).toThrow(/Gewicht/)
    await expect(importBackup(zero as never)).rejects.toThrow(/Gewicht/)
    expect((await listBirds())[0]?.name).toBe('Bleibt')
  })

  it('entfernt Reaktionen eines gelöschten Vogels aus Datenbank und Sicherung', async () => {
    const bird = await saveBird(createEmptyBird({ name: 'Lotti' }))
    await addReaction({
      birdId: bird.id,
      exercisePath: '/zaehmen/hirse',
      exerciseTitle: 'Hirse aus der Hand',
      reaction: 'ruhig',
    })
    await deleteBird(bird.id)
    expect(await loadReactions()).toEqual([])
    expect((await exportBackup()).reactions).toEqual([])
  })

  it('nimmt eine ältere Sicherung mit Vogel und Gewicht an und weist auf fehlende Notfallnummern hin', async () => {
    const legacy = {
      app: 'Wellenstube',
      version: 1,
      exportedAt: '2026-01-02T00:00:00.000Z',
      birds: [
        {
          id: 'old-1',
          name: 'Sunny',
          sex: 'unbekannt',
          color: '',
          birthYear: '',
          withMeSince: '',
          ringNumber: '',
          illnesses: [],
          likes: '',
          dislikes: '',
          weights: [{ id: 'w1', date: '2026-01-02', grams: 42 }],
          vetName: '',
          vetPhone: '',
          notes: '',
          isExample: false,
          createdAt: '2026-01-02T00:00:00.000Z',
          updatedAt: '2026-01-02T00:00:00.000Z',
        },
      ],
      checklist: { date: '2026-01-02', week: '2026-W01', daily: {}, weekly: {} },
      settings: { fontSize: 'normal' },
    }
    const parsed = parseBackup(JSON.stringify(legacy))
    expect(previewBackup(parsed).missingEmergencyContacts).toBe(true)
    await importBackup(parsed)
    const birds = await listBirds()
    expect(birds).toHaveLength(1)
    expect(birds[0]?.name).toBe('Sunny')
    expect(birds[0]?.weights[0]?.grams).toBe(42)
  })

  it('liest das deutsche Dezimalkomma und lehnt ungültige Eingaben ab', () => {
    expect(parseWeightGrams('39,5')).toBe(39.5)
    expect(parseWeightGrams('39.5')).toBe(39.5)
    for (const invalid of ['', ',', '0', '-5', '39,5g', 'abc', '39,']) {
      expect(parseWeightGrams(invalid)).toBeNull()
    }
  })

  it('bewahrt Vogel und Übung gemeinsam in der letzten Übung', async () => {
    const bird = await saveBird(createEmptyBird({ name: 'Pico' }))
    await saveLastExercise({
      path: '/training/target',
      title: 'Target',
      kind: 'training',
      birdId: bird.id,
    })
    const saved = await loadLastExercise()
    expect(saved?.path).toBe('/training/target')
    expect(saved?.birdId).toBe(bird.id)
    expect((await getBird(bird.id))?.name).toBe('Pico')
  })
})
