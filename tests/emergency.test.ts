import { beforeEach, describe, expect, it } from 'vitest'
import { resetDatabaseForTests } from '../src/lib/db'
import {
  callablePhone,
  loadEmergencyContacts,
  saveEmergencyContacts,
  telHref,
} from '../src/lib/emergency'

describe('Notfall-Kontakte', () => {
  beforeEach(async () => {
    await resetDatabaseForTests()
  })

  it('speichert Praxis und Notdienst ohne Vogelprofil in IndexedDB', async () => {
    expect(await loadEmergencyContacts()).toEqual({
      vetName: '',
      vetPhone: '',
      emergencyPhone: '',
    })

    const saved = await saveEmergencyContacts({
      vetName: 'Vogelpraxis am Park',
      vetPhone: '030 5550123',
      emergencyPhone: '030 5550987',
    })

    expect(saved.vetPhone).toBe('030 5550123')
    expect(await loadEmergencyContacts()).toEqual(saved)
    expect(telHref(saved.vetPhone)).toBe('tel:0305550123')
    expect(callablePhone('')).toBeNull()
    expect(telHref('Beispiel-Praxis')).toBeNull()
  })
})
