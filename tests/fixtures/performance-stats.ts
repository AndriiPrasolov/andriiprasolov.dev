import type { PerformanceStats } from '@constants/types'

export const statsSnapshot: PerformanceStats = {
  timestamp: 1000,
  fps: 59.6,
  frameTimeMs: 16.8,
  appMemoryBytes: null,
  appMemorySampledAt: null,
  jsHeapUsedBytes: 2 * 1024 ** 2,
  deviceMemoryGiB: 8,
  logicalCpuCount: 8,
  cpuPressure: 'fair',
  cpuUtilizationPercent: null,
  gpuUtilizationPercent: null,
  systemRamUsedBytes: null,
}
