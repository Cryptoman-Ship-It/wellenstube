export function todayIso(now = new Date()): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isoWeekKey(now = new Date()): string {
  const date = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day)
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1))
  const week = Math.ceil(((date.getTime() - yearStart.getTime()) / 86400000 + 1) / 7)
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`
}

export function formatGermanDate(iso: string): string {
  if (!iso) return ''
  const [year, month, day] = iso.split('-')
  if (!year || !month || !day) return iso
  return `${day}.${month}.${year}`
}

export function ageFromBirthYear(birthYear: string, now = new Date()): string {
  const year = Number.parseInt(birthYear, 10)
  if (!Number.isFinite(year) || year < 1980 || year > now.getFullYear()) {
    return ''
  }
  const age = now.getFullYear() - year
  if (age <= 0) return 'unter 1 Jahr'
  if (age === 1) return '1 Jahr'
  return `${age} Jahre`
}

export function sexLabel(sex: string): string {
  if (sex === 'hahn') return 'Hahn'
  if (sex === 'henne') return 'Henne'
  return 'Unbekannt'
}
