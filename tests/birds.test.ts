import { beforeEach, describe, expect, it } from 'vitest'
import {
  addWeight,
  createEmptyBird,
  deleteBird,
  getBird,
  listBirds,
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
})
