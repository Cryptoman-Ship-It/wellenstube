import type { WeightEntry } from '../types'
import { formatGermanNumber } from './weightInput'

export type WeightRange = '4w' | '3m'

export function sortedWeights(weights: WeightEntry[]): WeightEntry[] {
  return weights
    .map((entry, index) => ({ entry, index }))
    .sort((left, right) => {
      const byDate = left.entry.date.localeCompare(right.entry.date)
      if (byDate !== 0) return byDate

      const leftCreated = left.entry.createdAt
      const rightCreated = right.entry.createdAt
      if (leftCreated && rightCreated && leftCreated !== rightCreated) {
        return leftCreated.localeCompare(rightCreated)
      }
      if (leftCreated && !rightCreated) return 1
      if (!leftCreated && rightCreated) return -1
      if (!leftCreated && !rightCreated) {
        return right.index - left.index
      }
      return left.index - right.index
    })
    .map((item) => item.entry)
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
  const sign = delta > 0 ? '+' : '-'
  return `${sign}${formatGermanNumber(Math.abs(delta))} g`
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
  const endIso = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
  return sortedWeights(weights).filter((entry) => entry.date >= startIso && entry.date <= endIso)
}

export interface ChartPoint {
  x: number
  y: number
  entry: WeightEntry
}

function measurementDayTime(date: string): number {
  const parsed = Date.parse(`${date}T00:00:00Z`)
  return Number.isFinite(parsed) ? parsed : 0
}

export function chartPoints(
  weights: WeightEntry[],
  width: number,
  height: number,
  padding = 28,
  alreadySorted = false,
): ChartPoint[] {
  const ordered = alreadySorted ? weights : sortedWeights(weights)
  if (ordered.length === 0) return []
  const grams = ordered.map((entry) => entry.grams)
  const min = Math.min(...grams)
  const max = Math.max(...grams)
  const span = Math.max(max - min, 1)
  const innerW = Math.max(width - padding * 2, 1)
  const innerH = Math.max(height - padding * 2, 1)

  const seen = new Map<string, number>()
  const times = ordered.map((entry) => {
    const count = seen.get(entry.date) ?? 0
    seen.set(entry.date, count + 1)
    return measurementDayTime(entry.date) + count * 60_000
  })
  const minTime = Math.min(...times)
  const maxTime = Math.max(...times)
  const timeSpan = Math.max(maxTime - minTime, 1)

  return ordered.map((entry, index) => {
    const x =
      ordered.length === 1
        ? width / 2
        : padding + ((times[index]! - minTime) / timeSpan) * innerW
    const y = padding + (1 - (entry.grams - min) / span) * innerH
    return { x, y, entry }
  })
}

export function buildWeightChartPoints(
  weights: WeightEntry[],
  width: number,
  height: number,
  range: WeightRange = '4w',
  now = new Date(),
): ChartPoint[] {
  return chartPoints(weightsInRange(weights, range, now), width, height, 28, true)
}
