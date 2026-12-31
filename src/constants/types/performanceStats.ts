export type CpuPressure = 'nominal' | 'fair' | 'serious' | 'critical'

/** Browser telemetry snapshot. Unavailable readings are null. Timestamps are Unix milliseconds. */
export type PerformanceStats = Readonly<{
  timestamp: number
  fps: number | null
  frameTimeMs: number | null
  appMemoryBytes: number | null
  appMemorySampledAt: number | null
  jsHeapUsedBytes: number | null
  deviceMemoryGiB: number | null
  logicalCpuCount: number
  cpuPressure: CpuPressure | null
  cpuUtilizationPercent: null
  gpuUtilizationPercent: null
  systemRamUsedBytes: null
}>

/** Main-thread readings sent to the worker before it calculates frame metrics. */
export type PageSample = Pick<
  PerformanceStats,
  'timestamp' | 'appMemoryBytes' | 'appMemorySampledAt' | 'jsHeapUsedBytes'
> & {
  frameCount: number
  frameDurationMs: number
}
