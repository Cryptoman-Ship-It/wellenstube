import type { FoodItem, FoodStatus } from '../types'

export type FoodFilter = 'alle' | FoodStatus

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('de-DE')
    .replaceAll('ä', 'ae')
    .replaceAll('ö', 'oe')
    .replaceAll('ü', 'ue')
    .replaceAll('ß', 'ss')
    .trim()
}

export function foodStatusLabel(status: FoodStatus): string {
  if (status === 'erlaubt') return 'Erlaubt'
  if (status === 'masse') return 'In Maßen'
  return 'Giftig'
}

export function foodStatusIcon(status: FoodStatus): string {
  if (status === 'erlaubt') return '✓'
  if (status === 'masse') return '!'
  return '✕'
}

export function filterFoods(
  foods: FoodItem[],
  query: string,
  filter: FoodFilter,
): FoodItem[] {
  const needle = normalize(query)
  return foods.filter((food) => {
    if (filter !== 'alle' && food.status !== filter) {
      return false
    }
    if (!needle) {
      return true
    }
    const haystack = normalize(
      [food.name, food.explanation, food.tip, ...food.aliases].join(' '),
    )
    return haystack.includes(needle)
  })
}
