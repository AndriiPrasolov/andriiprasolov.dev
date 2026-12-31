import type { PageSample, PerformanceStats } from '@constants/types'

import { APP_MEMORY_INTERVAL_MS } from './constants'

/** Samples page timing and memory, forwards worker snapshots, and returns cleanup when started. */
export const performanceStats = (
  intervalMs: number,
  onSnapshot: (snapshot: PerformanceStats | null) => void,
) => {
  let worker: Worker

  try {
    worker = new Worker(new URL('./stats.worker.ts', import.meta.url), { type: 'module' })
  } catch {
    return
  }

  const performance = window.performance as Performance & {
    memory?: { usedJSHeapSize: number }
    measureUserAgentSpecificMemory?: () => Promise<{ bytes: number }>
  }
  let previousFrame: number | null = null
  let frameCount = 0
  let frameDurationMs = 0
  let animationFrame = 0
  let nextMemorySampleAt = 0
  let appMemoryBytes: number | null = null
  let appMemorySampledAt: number | null = null

  const recordFrame = (timestamp: number) => {
    if (previousFrame !== null) {
      frameCount++
      frameDurationMs += timestamp - previousFrame
    }
    previousFrame = timestamp
    animationFrame = window.requestAnimationFrame(recordFrame)
  }

  const updateVisibility = () => {
    window.cancelAnimationFrame(animationFrame)
    previousFrame = null
    frameCount = 0
    frameDurationMs = 0

    if (!document.hidden) {
      animationFrame = window.requestAnimationFrame(recordFrame)
    }
  }

  const sampleAppMemory = async () => {
    if (!window.crossOriginIsolated || !performance.measureUserAgentSpecificMemory) return

    nextMemorySampleAt = Infinity
    try {
      appMemoryBytes = (await performance.measureUserAgentSpecificMemory()).bytes
      appMemorySampledAt = Date.now()
    } catch {
      appMemoryBytes = null
      appMemorySampledAt = null
    } finally {
      nextMemorySampleAt = Date.now() + APP_MEMORY_INTERVAL_MS
    }
  }

  const sendSample = () => {
    const timestamp = Date.now()
    const sample: PageSample = {
      timestamp,
      frameCount,
      frameDurationMs,
      appMemoryBytes,
      appMemorySampledAt,
      jsHeapUsedBytes: performance.memory?.usedJSHeapSize ?? null,
    }

    frameCount = 0
    frameDurationMs = 0
    worker.postMessage(sample)

    if (!document.hidden && timestamp >= nextMemorySampleAt) void sampleAppMemory()
  }

  const stop = () => {
    window.clearInterval(timer)
    window.cancelAnimationFrame(animationFrame)
    document.removeEventListener('visibilitychange', updateVisibility)
    worker.terminate()
  }

  worker.onmessage = ({ data }: MessageEvent<PerformanceStats>) => onSnapshot(data)
  worker.onerror = () => {
    stop()
    onSnapshot(null)
  }
  document.addEventListener('visibilitychange', updateVisibility)
  updateVisibility()
  const timer = window.setInterval(sendSample, intervalMs)
  sendSample()

  return stop
}
