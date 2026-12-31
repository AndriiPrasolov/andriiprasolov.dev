'use client'

import { useContext, useSyncExternalStore } from 'react'

import { PerformanceStatsContext } from './provider'

const getServerSnapshot = () => null

/** Returns the latest snapshot, or null until the worker publishes one. */
export const usePerformanceStats = () => {
  const store = useContext(PerformanceStatsContext)

  if (!store) {
    throw new Error('usePerformanceStats must be used inside PerformanceStatsProvider')
  }

  return useSyncExternalStore(store.subscribe, store.getSnapshot, getServerSnapshot)
}
