'use client'

import { createContext, createElement, useMemo } from 'react'
import type { ReactNode } from 'react'

import { DEFAULT_PERFORMANCE_STATS_INTERVAL_MS } from '@constants'

import { MAX_TIMER_INTERVAL_MS } from './constants'
import { createStatsStore } from './utils'

/** Shares a single stats store with all consumers under the provider. */
export const PerformanceStatsContext = createContext<ReturnType<typeof createStatsStore> | null>(
  null,
)

type PerformanceStatsProviderProps = {
  children: ReactNode
  intervalMs?: number
}

/** Sets the snapshot cadence. Collection starts when the first consumer subscribes. */
export const PerformanceStatsProvider = ({
  children,
  intervalMs = DEFAULT_PERFORMANCE_STATS_INTERVAL_MS,
}: PerformanceStatsProviderProps) => {
  const delay = Number.isFinite(intervalMs)
    ? Math.min(Math.max(intervalMs, 1), MAX_TIMER_INTERVAL_MS)
    : DEFAULT_PERFORMANCE_STATS_INTERVAL_MS
  const store = useMemo(() => createStatsStore(delay), [delay])

  return createElement(PerformanceStatsContext, { value: store }, children)
}
