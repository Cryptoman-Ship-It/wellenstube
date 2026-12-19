import { beforeEach, describe, expect, it } from 'vitest'
import { exportBackup, importBackup, parseBackup, serializeBackup } from '../src/lib/backup'
import { createEmptyBird, getBird, saveBird } from '../src/lib/birds'
import {
  addReaction,
  loadReactions,
  persistDiaryEntry,
  reactionHint,
  shouldShowWeighPrompt,
} from '../src/lib/companion'
import { resetDatabaseForTests } from '../src/lib/db'
import { loadSettings, saveSettings } from '../src/lib/settings'

describe('Begleiter, Tagebuch und Wiegetag', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('speichert eine Übungsreaktion und gibt einen ruhigen Hinweis', async () => {
    const bird = await saveBird(createEmptyBird({ name: 'Nori' }))
    await addReaction({
      birdId: bird.id,
      exercisePath: '/zaehmen/hirse',
      exerciseTitle: 'Hirse aus der Hand',
      reaction: 'zurueck',
    })
    const saved = await loadReactions()
    expect(saved[0]?.reaction).toBe('zurueck')
    expect(reactionHint('zurueck')).toContain('mehr Abstand')
    expect(reactionHint('ruhig')).toContain('denselben Schritt')
    expect(reactionHint('naeher')).toContain('Schöner Fortschritt')
  })

  it('legt Tagebucheinträge am Vogel ab und nimmt sie in die Sicherung auf', async () => {
    const bird = await saveBird(createEmptyBird({ name: 'Kiki' }))
    await persistDiaryEntry(bird, 'Hirse aus der Hand genommen')
    expect((await getBird(bird.id))?.diary?.[0]?.text).toBe('Hirse aus der Hand genommen')

    const raw = serializeBackup(await exportBackup())
    await resetDatabaseForTests()
    await importBackup(parseBackup(raw))
    const restored = (await exportBackup()).birds[0]
    expect(restored?.diary?.[0]?.text).toBe('Hirse aus der Hand genommen')
  })

  it('zeigt den Wiegetag nur am gewählten Tag und ohne heutiges Gewicht', async () => {
    await saveSettings({ fontSize: 'normal', weighDay: 'samstag' })
    expect((await loadSettings()).weighDay).toBe('samstag')

    const bird = createEmptyBird({
      name: 'Mika',
      weights: [{ id: 'w1', date: '2026-12-18', grams: 41 }],
    })
    const saturday = new Date('2026-12-19T10:00:00')
    expect(
      shouldShowWeighPrompt({
        weighDay: 'samstag',
        dismissedDate: '',
        birds: [bird],
        now: saturday,
      }),
    ).toBe(true)
    expect(
      shouldShowWeighPrompt({
        weighDay: 'samstag',
        dismissedDate: '2026-12-19',
        birds: [bird],
        now: saturday,
      }),
    ).toBe(false)
    expect(
      shouldShowWeighPrompt({
        weighDay: 'aus',
        dismissedDate: '',
        birds: [bird],
        now: saturday,
      }),
    ).toBe(false)
  })
})
