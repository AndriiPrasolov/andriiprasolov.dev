/// <reference lib="webworker" />

import type { CpuPressure, PageSample, PerformanceStats } from '@constants/types'

import { CPU_PRESSURE_INTERVAL_MS } from './constants'

const scope = self as unknown as DedicatedWorkerGlobalScope & {
  PressureObserver?: new (callback: (records: { state: CpuPressure }[]) => void) => {
    observe: (source: 'cpu', options: { sampleInterval: number }) => Promise<void>
  }
}

const navigator = scope.navigator as WorkerNavigator & { deviceMemory?: number }
let cpuPressure: CpuPressure | null = null

if (scope.PressureObserver) {
  const observer = new scope.PressureObserver((records) => {
    cpuPressure = records.at(-1)?.state ?? cpuPressure
  })
  void observer.observe('cpu', { sampleInterval: CPU_PRESSURE_INTERVAL_MS }).catch(() => {
    cpuPressure = null
  })
}

/** Combines page samples with worker-side device readings to publish one snapshot. */
scope.onmessage = ({ data }: MessageEvent<PageSample>) => {
  const { frameCount, frameDurationMs, ...pageStats } = data
  const frameTimeMs = frameDurationMs > 0 ? frameDurationMs / frameCount : null
  const snapshot: PerformanceStats = {
    ...pageStats,
    fps: frameTimeMs === null ? null : 1000 / frameTimeMs,
    frameTimeMs,
    deviceMemoryGiB: navigator.deviceMemory ?? null,
    logicalCpuCount: navigator.hardwareConcurrency,
    cpuPressure,
    cpuUtilizationPercent: null,
    gpuUtilizationPercent: null,
    systemRamUsedBytes: null,
  }
  scope.postMessage(snapshot)
}
