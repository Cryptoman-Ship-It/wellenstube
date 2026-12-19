export function parseWeightGrams(raw: string): number | null {
  const text = raw.trim()
  if (!/^\d+(?:[.,]\d+)?$/.test(text)) return null
  const value = Number(text.replace(',', '.'))
  if (!Number.isFinite(value) || value <= 0) return null
  return value
}

export function formatGermanNumber(value: number): string {
  return value.toLocaleString('de-DE', { maximumFractionDigits: 2 })
}

export function formatGermanGrams(grams: number): string {
  return `${formatGermanNumber(grams)} g`
}

export function weightInputValue(grams: number): string {
  return formatGermanNumber(grams)
}
