import type { FoodStatus } from '../types'
import { foodStatusIcon, foodStatusLabel, foodTone } from '../lib/foodSearch'

export function StatusBadge({ status }: { status: FoodStatus }) {
  const tone = foodTone(status)
  return (
    <span className={`badge ${tone} ${status}`}>
      <span className={`traffic-dot ${tone}`} aria-hidden="true" />
      <span>
        <span aria-hidden="true">{foodStatusIcon(status)}</span> {foodStatusLabel(status)}
      </span>
    </span>
  )
}
