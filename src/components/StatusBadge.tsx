import type { FoodStatus } from '../types'
import { foodStatusIcon, foodStatusLabel } from '../lib/foodSearch'

export function StatusBadge({ status }: { status: FoodStatus }) {
  return (
    <span className={`badge ${status}`}>
      <span aria-hidden="true">{foodStatusIcon(status)}</span>
      <span>{foodStatusLabel(status)}</span>
    </span>
  )
}
