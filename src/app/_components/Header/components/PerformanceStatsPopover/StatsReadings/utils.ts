import type { Reading } from './constants'

export const formatReading = (
  value: number | string | null | undefined,
  { unit, precision = 0, divisor = 1 }: Reading,
) => {
  if (value == null) return 'Unavailable'
  if (typeof value !== 'number' || !unit) return value

  return `${(value / divisor).toFixed(precision)} ${unit}`
}
