'use client'

import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** Returns false during server rendering and hydration, then true in the browser. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
