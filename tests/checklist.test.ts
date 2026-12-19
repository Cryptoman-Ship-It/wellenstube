import { describe, expect, it } from 'vitest'
import { normalizeChecklist, toggleChecklistItem } from '../src/lib/checklistLogic'

describe('Tages-Checkliste', () => {
  it('setzt tägliche Haken am nächsten Tag zurück', () => {
    const monday = new Date('2026-12-14T10:00:00')
    const tuesday = new Date('2026-12-15T10:00:00')
    const saved = toggleChecklistItem(
      normalizeChecklist(undefined, monday),
      'daily',
      'water',
    )
    const withWeekly = toggleChecklistItem(saved, 'weekly', 'weigh')

    const nextDay = normalizeChecklist(withWeekly, tuesday)
    expect(nextDay.daily.water).toBeUndefined()
    expect(nextDay.weekly.weigh).toBe(true)
  })

  it('setzt das Wiegen in einer neuen Woche zurück', () => {
    const sunday = new Date('2026-12-20T10:00:00')
    const nextMonday = new Date('2026-12-21T10:00:00')
    const saved = toggleChecklistItem(
      normalizeChecklist(undefined, sunday),
      'weekly',
      'weigh',
    )
    const nextWeek = normalizeChecklist(saved, nextMonday)
    expect(nextWeek.weekly.weigh).toBeUndefined()
  })
})
