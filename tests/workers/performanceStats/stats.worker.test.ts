// @vitest-environment node

import type { CpuPressure, PageSample, PerformanceStats } from '@constants/types'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'

const sample: PageSample = {
  timestamp: 1000,
  frameCount: 3,
  frameDurationMs: 60,
  appMemoryBytes: 4096,
  appMemorySampledAt: 900,
  jsHeapUsedBytes: 1024,
}

const setupScope = (
  options: {
    deviceMemory?: number
    PressureObserver?: new (onRecords: (records: { state: CpuPressure }[]) => void) => {
      observe: () => Promise<void>
    }
  } = {},
) => {
  const scope = {
    navigator: { hardwareConcurrency: 8, deviceMemory: options.deviceMemory },
    PressureObserver: options.PressureObserver,
    postMessage: vi.fn<(snapshot: PerformanceStats) => void>(),
    onmessage: undefined as ((event: { data: PageSample }) => void) | undefined,
  }

  vi.stubGlobal('self', scope)
  return scope
}

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

test('combines timing and memory samples with device readings', async () => {
  const scope = setupScope({ deviceMemory: 8 })
  await import('../../../src/workers/performanceStats/stats.worker')

  scope.onmessage?.({ data: sample })
  expect(scope.postMessage).toHaveBeenLastCalledWith({
    timestamp: 1000,
    fps: 50,
    frameTimeMs: 20,
    appMemoryBytes: 4096,
    appMemorySampledAt: 900,
    jsHeapUsedBytes: 1024,
    deviceMemoryGiB: 8,
    logicalCpuCount: 8,
    cpuPressure: null,
    cpuUtilizationPercent: null,
    gpuUtilizationPercent: null,
    systemRamUsedBytes: null,
  })
})

test('reports unavailable readings when timing, device memory, and pressure are missing', async () => {
  const scope = setupScope()
  await import('../../../src/workers/performanceStats/stats.worker')

  scope.onmessage?.({ data: { ...sample, frameCount: 0, frameDurationMs: 0 } })
  expect(scope.postMessage).toHaveBeenLastCalledWith(
    expect.objectContaining({
      fps: null,
      frameTimeMs: null,
      deviceMemoryGiB: null,
      cpuPressure: null,
    }),
  )
})

test('uses the newest CPU pressure reading and handles a rejected observer', async () => {
  let notify: ((records: { state: CpuPressure }[]) => void) | undefined
  let reject: ((error: Error) => void) | undefined
  const observe = vi.fn(
    () =>
      new Promise<void>((_, rejectObserver) => {
        reject = rejectObserver
      }),
  )
  const scope = setupScope({
    PressureObserver: class {
      observe = observe

      constructor(onRecords: NonNullable<typeof notify>) {
        notify = onRecords
      }
    },
  })
  await import('../../../src/workers/performanceStats/stats.worker')
  expect(observe).toHaveBeenCalledWith('cpu', { sampleInterval: 1000 })

  notify?.([{ state: 'nominal' }, { state: 'serious' }])
  notify?.([])
  scope.onmessage?.({ data: sample })
  expect(scope.postMessage).toHaveBeenLastCalledWith(
    expect.objectContaining({ cpuPressure: 'serious' }),
  )

  reject?.(new Error('Observer unavailable'))
  await Promise.resolve()
  scope.onmessage?.({ data: sample })
  expect(scope.postMessage).toHaveBeenLastCalledWith(expect.objectContaining({ cpuPressure: null }))
})
