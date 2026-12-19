import type { EmergencyContacts } from '../types'
import { getDb } from './db'

const EMERGENCY_KEY = 'emergency'

export const defaultEmergencyContacts: EmergencyContacts = {
  vetName: '',
  vetPhone: '',
  emergencyPhone: '',
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '')
}

export function callablePhone(phone: string): string | null {
  const normalized = normalizePhone(phone)
  const digits = normalized.replace(/\D/g, '')
  if (digits.length < 3) return null
  return normalized
}

export function telHref(phone: string): string | null {
  const callable = callablePhone(phone)
  return callable ? `tel:${callable}` : null
}

export function normalizeEmergencyContacts(
  value: Partial<EmergencyContacts> | undefined,
): EmergencyContacts {
  return {
    vetName: typeof value?.vetName === 'string' ? value.vetName.trim() : '',
    vetPhone: typeof value?.vetPhone === 'string' ? value.vetPhone.trim() : '',
    emergencyPhone:
      typeof value?.emergencyPhone === 'string' ? value.emergencyPhone.trim() : '',
  }
}

export async function loadEmergencyContacts(): Promise<EmergencyContacts> {
  const db = await getDb()
  const saved = (await db.get('meta', EMERGENCY_KEY)) as EmergencyContacts | undefined
  return normalizeEmergencyContacts(saved)
}

export async function saveEmergencyContacts(
  contacts: EmergencyContacts,
): Promise<EmergencyContacts> {
  const next = normalizeEmergencyContacts(contacts)
  const db = await getDb()
  await db.put('meta', next, EMERGENCY_KEY)
  return next
}
