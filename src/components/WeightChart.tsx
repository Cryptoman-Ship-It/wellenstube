import { useMemo, useState } from 'react'
import { formatGermanDate } from '../lib/dates'
import { formatGermanGrams, formatGermanNumber } from '../lib/weightInput'
import {
  buildWeightChartPoints,
  weightsInRange,
  type WeightRange,
} from '../lib/weights'
import type { WeightEntry } from '../types'

export function WeightChart({ weights }: { weights: WeightEntry[] }) {
  const [range, setRange] = useState<WeightRange>('4w')
  const visible = useMemo(() => weightsInRange(weights, range), [weights, range])
  const width = 320
  const height = 148
  const points = useMemo(
    () => buildWeightChartPoints(weights, width, height, range),
    [weights, range],
  )
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
  const grams = visible.map((entry) => entry.grams)
  const min = grams.length ? Math.min(...grams) : 0
  const max = grams.length ? Math.max(...grams) : 0

  return (
    <div className="weight-chart stack">
      <div className="chart-toggle" role="group" aria-label="Zeitraum für den Gewichtsverlauf">
        <button
          type="button"
          className={range === '4w' ? 'btn' : 'btn ghost'}
          aria-pressed={range === '4w'}
          onClick={() => setRange('4w')}
        >
          4 Wochen
        </button>
        <button
          type="button"
          className={range === '3m' ? 'btn' : 'btn ghost'}
          aria-pressed={range === '3m'}
          onClick={() => setRange('3m')}
        >
          3 Monate
        </button>
      </div>

      {visible.length === 0 ? (
        <p className="muted">
          {weights.length === 0
            ? 'Noch kein Gewicht für den Verlauf.'
            : 'In diesem Zeitraum gibt es noch keine Messung.'}
        </p>
      ) : (
        <figure className="chart-figure">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`Gewichtsverlauf mit ${visible.length} ${visible.length === 1 ? 'Messung' : 'Messungen'}`}
          >
            <line x1="28" y1="24" x2="28" y2="120" stroke="#d5cec1" strokeWidth="2" />
            <line x1="28" y1="120" x2="292" y2="120" stroke="#d5cec1" strokeWidth="2" />
            {points.length > 1 ? (
              <path d={path} fill="none" stroke="#2f5a48" strokeWidth="3" strokeLinejoin="round" />
            ) : null}
            {points.map((point) => (
              <circle key={point.entry.id} cx={point.x} cy={point.y} r="5" fill="#2f5a48" />
            ))}
            <text x="32" y="18" fontSize="12" fill="#3d4742">
              {formatGermanNumber(max)} g
            </text>
            <text x="32" y="140" fontSize="12" fill="#3d4742">
              {formatGermanNumber(min)} g
            </text>
          </svg>
          <figcaption className="muted">
            {visible.length === 1
              ? `Eine Messung: ${formatGermanGrams(visible[0]?.grams ?? 0)} am ${formatGermanDate(visible[0]?.date ?? '')}`
              : `${formatGermanDate(visible[0]?.date ?? '')} bis ${formatGermanDate(visible.at(-1)?.date ?? '')}`}
          </figcaption>
        </figure>
      )}
    </div>
  )
}
