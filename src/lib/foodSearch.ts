import type { FoodItem, FoodStatus } from '../types'

export type FoodFilter = 'alle' | 'erlaubt' | 'masse' | 'ungeeignet' | 'giftig'

export const FOOD_SEARCH_BANNER =
  'Suche zeigt alle Sicherheitsstufen, damit keine Warnung verborgen bleibt.'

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

export function foodTone(status: FoodStatus): 'gruen' | 'gelb' | 'orange' | 'rot' {
  if (status === 'erlaubt') return 'gruen'
  if (status === 'masse') return 'gelb'
  if (status === 'ungeeignet') return 'orange'
  return 'rot'
}

export function foodStatusLabel(status: FoodStatus): string {
  if (status === 'erlaubt') return 'Geeignet'
  if (status === 'masse') return 'Nur in kleinen Mengen'
  if (status === 'ungeeignet') return 'Ungeeignet'
  return 'Giftig'
}

export function foodStatusIcon(status: FoodStatus): string {
  if (status === 'erlaubt') return '✓'
  if (status === 'masse') return '◦'
  if (status === 'ungeeignet') return '–'
  return '✕'
}

export function foodSummary(food: FoodItem): string {
  if (food.summary) return food.summary
  const sentence = food.explanation.split(/(?<=\.)\s/)[0]
  return sentence || food.explanation
}

export function foodUncertainty(food: FoodItem): string | undefined {
  return food.uncertaintyNote || food.disputed
}

function nameRank(food: FoodItem, needle: string): number | null {
  const names = [food.name, ...food.aliases].map(normalize)
  if (names.some((name) => name === needle)) return 0
  if (names.some((name) => name.startsWith(needle))) return 1
  if (names.some((name) => name.includes(needle))) return 2
  return null
}

function textMatches(food: FoodItem, needle: string): boolean {
  const haystack = normalize(
    [food.explanation, food.tip, food.summary ?? '', foodUncertainty(food) ?? ''].join(' '),
  )
  return haystack.includes(needle)
}

function matchesFilter(food: FoodItem, filter: FoodFilter): boolean {
  if (filter === 'alle') return true
  return food.status === filter
}

export function filterFoods(
  foods: FoodItem[],
  query: string,
  filter: FoodFilter,
): FoodItem[] {
  const needle = normalize(query)
  const scoped = needle ? foods : foods.filter((food) => matchesFilter(food, filter))

  if (!needle) {
    return scoped
  }

  const named: { food: FoodItem; rank: number; index: number }[] = []
  const textual: { food: FoodItem; index: number }[] = []

  scoped.forEach((food, index) => {
    const rank = nameRank(food, needle)
    if (rank !== null) {
      named.push({ food, rank, index })
      return
    }
    if (textMatches(food, needle)) {
      textual.push({ food, index })
    }
  })

  named.sort((a, b) => a.rank - b.rank || a.index - b.index)
  return [...named.map((item) => item.food), ...textual.map((item) => item.food)]
}

export function searchIgnoresFilter(query: string, filter: FoodFilter): boolean {
  return Boolean(normalize(query)) && filter !== 'alle'
}
