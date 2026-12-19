import { beforeEach, describe, expect, it } from 'vitest'
import { exportBackup, importBackup, parseBackup, serializeBackup } from '../src/lib/backup'
import { createEmptyBird, listBirds, saveBird } from '../src/lib/birds'
import { resetDatabaseForTests } from '../src/lib/db'
import { isoWeekKey, todayIso } from '../src/lib/dates'
import { saveChecklist, saveSettings } from '../src/lib/settings'

describe('Sicherung', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('exportiert und importiert Vögel, Checkliste und Schriftgröße', async () => {
    await saveBird(createEmptyBird({ name: 'Sunny', notes: 'Beispielnotiz' }))
    await saveChecklist({
      date: todayIso(),
      week: isoWeekKey(),
      daily: { water: true },
      weekly: { weigh: true },
    })
    await saveSettings({ fontSize: 'large', weighDay: 'sonntag' })

    const exported = await exportBackup()
    const raw = serializeBackup(exported)
    await resetDatabaseForTests()
    expect(await listBirds()).toHaveLength(0)

    await importBackup(parseBackup(raw))
    const birds = await listBirds()
    expect(birds).toHaveLength(1)
    expect(birds[0]?.name).toBe('Sunny')
    expect(birds[0]?.notes).toBe('Beispielnotiz')

    const again = await exportBackup()
    expect(again.settings.fontSize).toBe('large')
    expect(again.settings.weighDay).toBe('sonntag')
    expect(again.checklist.daily.water).toBe(true)
  })

  it('lehnt fremde Dateien ab', () => {
    expect(() => parseBackup('{"hello":true}')).toThrow(/Wellenstube/)
  })
})
