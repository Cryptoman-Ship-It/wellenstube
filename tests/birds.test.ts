import { beforeEach, describe, expect, it } from 'vitest'
import {
  addWeight,
  createEmptyBird,
  createExampleBird,
  deleteBird,
  getBird,
  listBirds,
  persistWeight,
  realBirdCount,
  saveBird,
} from '../src/lib/birds'
import { resetDatabaseForTests } from '../src/lib/db'

describe('Vogel-Daten', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('legt einen Vogel an, liest, ändert und löscht ihn', async () => {
    const created = await saveBird(
      createEmptyBird({
        name: '  Limon  ',
        color: 'Blau',
      }),
    )

    expect(created.name).toBe('Limon')
    expect(await listBirds()).toHaveLength(1)

    const loaded = await getBird(created.id)
    expect(loaded?.color).toBe('Blau')

    const updated = await saveBird(
      addWeight({ ...created, notes: 'Mag Gurke' }, '2026-12-19', 42),
    )
    expect(updated.weights[0]?.grams).toBe(42)
    expect((await getBird(created.id))?.notes).toBe('Mag Gurke')

    await deleteBird(created.id)
    expect(await listBirds()).toHaveLength(0)
  })

  it('verlangt einen Namen', async () => {
    await expect(saveBird(createEmptyBird({ name: '   ' }))).rejects.toThrow(/Namen/)
  })

  it('speichert ein Gewicht sofort in IndexedDB', async () => {
    const created = await saveBird(createEmptyBird({ name: 'Nori' }))
    const saved = await persistWeight(created.id, '2026-12-19', 39.5)
    expect(saved.weights[0]?.grams).toBe(39.5)
    expect((await getBird(created.id))?.weights[0]?.grams).toBe(39.5)
  })

  it('hält den Beispielvogel Piepsi ohne anrufbare Nummer und außerhalb der Paarzählung', async () => {
    const example = createExampleBird()
    expect(example.isExample).toBe(true)
    expect(example.vetPhone).toBe('')
    expect(example.vetName).toContain('nicht anrufbar')

    const real = createEmptyBird({ name: 'Kiki' })
    expect(realBirdCount([example])).toBe(0)
    expect(realBirdCount([example, real])).toBe(1)
    expect(realBirdCount([real, createEmptyBird({ name: 'Mika' })])).toBe(2)
  })
})
