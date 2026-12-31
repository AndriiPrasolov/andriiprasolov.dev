import { usePerformanceStats } from '@context'

import { readings } from './constants'
import { formatReading } from './utils'

export const StatsReadings = () => {
  const stats = usePerformanceStats()

  return (
    <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2">
      {readings.map((reading) => (
        <div key={reading.key} className="contents">
          <dt className="text-muted-foreground">{reading.label}</dt>
          <dd className="text-right tabular-nums">
            {formatReading(stats?.[reading.key], reading)}
          </dd>
        </div>
      ))}
    </dl>
  )
}
