import type { PerformanceStats } from '@constants/types'
import { performanceStats } from '@workers'

/** Shares one sampler across subscribers and releases it when the last subscriber leaves. */
export const createStatsStore = (intervalMs: number) => {
  const listeners = new Set<() => void>()
  let snapshot: PerformanceStats | null = null
  let stop: (() => void) | undefined

  return {
    getSnapshot: () => snapshot,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      if (listeners.size === 1) {
        stop = performanceStats(intervalMs, (stats) => {
          snapshot = stats
          listeners.forEach((notify) => notify())
        })
      }

      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) {
          stop?.()
          stop = undefined
          snapshot = null
        }
      }
    },
  }
}
