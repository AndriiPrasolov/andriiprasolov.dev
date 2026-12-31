import type { PerformanceStats } from '@constants/types'

const BYTES_PER_MEBIBYTE = 1024 ** 2

export type Reading = {
  key: keyof PerformanceStats
  label: string
  unit?: string
  precision?: number
  divisor?: number
}

export const readings = [
  { key: 'fps', label: 'Frame rate', unit: 'FPS' },
  { key: 'frameTimeMs', label: 'Frame time', unit: 'ms', precision: 1 },
  {
    key: 'appMemoryBytes',
    label: 'App memory',
    unit: 'MiB',
    precision: 1,
    divisor: BYTES_PER_MEBIBYTE,
  },
  {
    key: 'jsHeapUsedBytes',
    label: 'JS heap used',
    unit: 'MiB',
    precision: 1,
    divisor: BYTES_PER_MEBIBYTE,
  },
  { key: 'deviceMemoryGiB', label: 'Device memory', unit: 'GiB', precision: 1 },
  { key: 'logicalCpuCount', label: 'Logical CPU cores' },
  { key: 'cpuPressure', label: 'CPU pressure' },
] satisfies Reading[]
