import type { PageSample, PerformanceStats } from '@constants/types'
import { performanceStats } from '@workers'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

import { statsSnapshot } from '../../fixtures/performance-stats'

const setupWorker = () => {
  const worker = {
    postMessage: vi.fn<(sample: PageSample) => void>(),
    terminate: vi.fn(),
    onmessage: undefined as ((event: MessageEvent<PerformanceStats>) => void) | undefined,
    onerror: undefined as (() => void) | undefined,
  }
  vi.stubGlobal(
    'Worker',
    vi.fn(function () {
      return worker
    }),
  )
  return worker
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(1000)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
})

afterEach(() => {
  vi.clearAllTimers()
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

test('samples frame timings, resets after a visibility change, and cleans up', () => {
  const worker = setupWorker()
  const requestFrame = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(1)
  const cancelFrame = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
  const hidden = vi.spyOn(document, 'hidden', 'get')
  const onSnapshot = vi.fn()
  const stop = performanceStats(100, onSnapshot)

  try {
    expect(worker.postMessage).toHaveBeenLastCalledWith({
      timestamp: 1000,
      frameCount: 0,
      frameDurationMs: 0,
      appMemoryBytes: null,
      appMemorySampledAt: null,
      jsHeapUsedBytes: null,
    })

    requestFrame.mock.lastCall?.[0](20)
    requestFrame.mock.lastCall?.[0](36)
    requestFrame.mock.lastCall?.[0](54)
    vi.advanceTimersByTime(100)
    expect(worker.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ timestamp: 1100, frameCount: 2, frameDurationMs: 34 }),
    )

    hidden.mockReturnValue(true)
    document.dispatchEvent(new Event('visibilitychange'))
    expect(cancelFrame).toHaveBeenLastCalledWith(1)
    hidden.mockReturnValue(false)
    document.dispatchEvent(new Event('visibilitychange'))
    requestFrame.mock.lastCall?.[0](200)
    vi.advanceTimersByTime(100)
    expect(worker.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ frameCount: 0, frameDurationMs: 0 }),
    )

    worker.onmessage?.(new MessageEvent('message', { data: statsSnapshot }))
    expect(onSnapshot).toHaveBeenCalledWith(statsSnapshot)
  } finally {
    stop?.()
  }

  const sampleCount = worker.postMessage.mock.calls.length
  const frameCount = requestFrame.mock.calls.length
  vi.advanceTimersByTime(500)
  document.dispatchEvent(new Event('visibilitychange'))
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(worker.postMessage).toHaveBeenCalledTimes(sampleCount)
  expect(requestFrame).toHaveBeenCalledTimes(frameCount)
})

test('reports isolated app memory and JS heap, then clears app memory on rejection', async () => {
  const worker = setupWorker()
  const measure = vi.fn().mockResolvedValueOnce({ bytes: 4096 }).mockRejectedValueOnce(new Error())
  const browserPerformance = Object.create(window.performance, {
    memory: { value: { usedJSHeapSize: 1024 } },
    measureUserAgentSpecificMemory: { value: measure },
  })
  vi.stubGlobal('performance', browserPerformance)
  vi.stubGlobal('crossOriginIsolated', true)
  const stop = performanceStats(100, vi.fn())

  try {
    await vi.advanceTimersByTimeAsync(100)
    expect(worker.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        appMemoryBytes: 4096,
        appMemorySampledAt: 1000,
        jsHeapUsedBytes: 1024,
      }),
    )
    expect(measure).toHaveBeenCalledOnce()

    await vi.advanceTimersByTimeAsync(30_000)
    expect(measure).toHaveBeenCalledTimes(2)
    expect(worker.postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({ appMemoryBytes: null, appMemorySampledAt: null }),
    )
  } finally {
    stop?.()
  }
})

test('publishes an unavailable snapshot and shuts down when the worker fails', () => {
  const worker = setupWorker()
  const onSnapshot = vi.fn()
  performanceStats(100, onSnapshot)

  worker.onerror?.()
  vi.advanceTimersByTime(500)

  expect(onSnapshot).toHaveBeenCalledExactlyOnceWith(null)
  expect(worker.terminate).toHaveBeenCalledOnce()
  expect(worker.postMessage).toHaveBeenCalledOnce()
})

test('skips collection when worker creation fails', () => {
  vi.stubGlobal(
    'Worker',
    vi.fn(function () {
      throw new Error('Worker unavailable')
    }),
  )
  const onSnapshot = vi.fn()

  expect(performanceStats(100, onSnapshot)).toBeUndefined()
  expect(onSnapshot).not.toHaveBeenCalled()
})
