import type { WeightEntry } from '../types'

export type WeightRange = '4w' | '3m'

export function sortedWeights(weights: WeightEntry[]): WeightEntry[] {
  return [...weights].sort((a, b) => {
    const byDate = a.date.localeCompare(b.date)
    if (byDate !== 0) return byDate
    return a.id.localeCompare(b.id)
  })
}

export function previousWeight(weights: WeightEntry[]): WeightEntry | undefined {
  return sortedWeights(weights).at(-2)
}

export function latestSortedWeight(weights: WeightEntry[]): WeightEntry | undefined {
  return sortedWeights(weights).at(-1)
}

export function weightDeltaGrams(weights: WeightEntry[]): number | null {
  const latest = latestSortedWeight(weights)
  const previous = previousWeight(weights)
  if (!latest || !previous) return null
  return Math.round((latest.grams - previous.grams) * 10) / 10
}

export function weightDeltaLabel(weights: WeightEntry[]): string {
  const delta = weightDeltaGrams(weights)
  if (delta === null) return 'Noch kein Vergleich möglich.'
  if (delta === 0) return 'gleich geblieben'
  const sign = delta > 0 ? '+' : ''
  return `${sign}${delta} g`
}

export function weightsInRange(
  weights: WeightEntry[],
  range: WeightRange,
  now = new Date(),
): WeightEntry[] {
  const days = range === '4w' ? 28 : 92
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - (days - 1))
  const startIso = [
    start.getFullYear(),
    String(start.getMonth() + 1).padStart(2, '0'),
    String(start.getDate()).padStart(2, '0'),
  ].join('-')
  return sortedWeights(weights).filter((entry) => entry.date >= startIso)
}

export interface ChartPoint {
  x: number
  y: number
  entry: WeightEntry
}

export function chartPoints(
  weights: WeightEntry[],
  width: number,
  height: number,
  padding = 28,
): ChartPoint[] {
  if (weights.length === 0) return []
  const grams = weights.map((entry) => entry.grams)
  const min = Math.min(...grams)
  const max = Math.max(...grams)
  const span = Math.max(max - min, 1)
  const innerW = Math.max(width - padding * 2, 1)
  const innerH = Math.max(height - padding * 2, 1)

  return weights.map((entry, index) => {
    const x =
      weights.length === 1
        ? width / 2
        : padding + (index / (weights.length - 1)) * innerW
    const y = padding + (1 - (entry.grams - min) / span) * innerH
    return { x, y, entry }
  })
}
