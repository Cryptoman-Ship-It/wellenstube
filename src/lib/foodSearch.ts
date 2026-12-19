import type { FoodItem, FoodStatus } from '../types'

export type FoodFilter = 'alle' | 'erlaubt' | 'masse' | 'rot'

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('de-DE')
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .trim()
}

export function isRedStatus(status: FoodStatus): boolean {
  return status === 'giftig' || status === 'ungeeignet'
}

export function foodTone(status: FoodStatus): 'gruen' | 'gelb' | 'rot' {
  if (status === 'erlaubt') return 'gruen'
  if (status === 'masse') return 'gelb'
  return 'rot'
}

export function foodStatusLabel(status: FoodStatus): string {
  if (status === 'erlaubt') return 'Erlaubt'
  if (status === 'masse') return 'In Maßen'
  if (status === 'ungeeignet') return 'Ungeeignet'
  return 'Giftig'
}

export function foodStatusIcon(status: FoodStatus): string {
  if (status === 'erlaubt') return '✓'
  if (status === 'masse') return '!'
  return '✕'
}

export function foodSummary(food: FoodItem): string {
  if (food.summary) return food.summary
  const sentence = food.explanation.split(/(?<=\.)\s/)[0]
  return sentence || food.explanation
}

export function filterFoods(
  foods: FoodItem[],
  query: string,
  filter: FoodFilter,
): FoodItem[] {
  const needle = normalize(query)
  return foods.filter((food) => {
    if (filter === 'rot' && !isRedStatus(food.status)) return false
    if (filter !== 'alle' && filter !== 'rot' && food.status !== filter) {
      return false
    }
    if (!needle) {
      return true
    }
    const haystack = normalize(
      [
        food.name,
        food.explanation,
        food.tip,
        food.summary ?? '',
        food.disputed ?? '',
        ...food.aliases,
      ].join(' '),
    )
    return haystack.includes(needle)
  })
}
