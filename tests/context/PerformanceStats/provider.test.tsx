import { DEFAULT_PERFORMANCE_STATS_INTERVAL_MS } from '@constants'
import { PerformanceStatsProvider, usePerformanceStats } from '@context'
import { act, render, renderHook, screen } from '@testing-library/react'
import { performanceStats } from '@workers'
import { renderToString } from 'react-dom/server'
import { beforeEach, expect, test, vi } from 'vitest'

import { statsSnapshot } from '../../fixtures/performance-stats'

vi.mock('@workers', () => ({ performanceStats: vi.fn() }))

const sampler = vi.mocked(performanceStats)

const Fps = ({ label }: { label: string }) => {
  const stats = usePerformanceStats()
  return <output aria-label={label}>{stats?.fps ?? 'Pending'}</output>
}

beforeEach(() => {
  sampler.mockReset()
})

test('shares one sampler and stops it when the last subscriber leaves', () => {
  const stop = vi.fn()
  sampler.mockReturnValue(stop)

  const { rerender } = render(<PerformanceStatsProvider>{null}</PerformanceStatsProvider>)
  expect(sampler).not.toHaveBeenCalled()

  rerender(
    <PerformanceStatsProvider>
      <Fps label="First FPS" />
      <Fps label="Second FPS" />
    </PerformanceStatsProvider>,
  )
  expect(sampler).toHaveBeenCalledExactlyOnceWith(
    DEFAULT_PERFORMANCE_STATS_INTERVAL_MS,
    expect.any(Function),
  )
  expect(screen.getByLabelText('First FPS')).toHaveTextContent('Pending')
  act(() => sampler.mock.calls[0][1](statsSnapshot))
  expect(screen.getByLabelText('First FPS')).toHaveTextContent('59.6')
  expect(screen.getByLabelText('Second FPS')).toHaveTextContent('59.6')

  rerender(
    <PerformanceStatsProvider>
      <Fps label="First FPS" />
    </PerformanceStatsProvider>,
  )
  expect(stop).not.toHaveBeenCalled()
  rerender(<PerformanceStatsProvider>{null}</PerformanceStatsProvider>)
  expect(stop).toHaveBeenCalledOnce()

  rerender(
    <PerformanceStatsProvider>
      <Fps label="First FPS" />
    </PerformanceStatsProvider>,
  )
  expect(sampler).toHaveBeenCalledTimes(2)
  expect(screen.getByLabelText('First FPS')).toHaveTextContent('Pending')
})

test.each([
  [125, 125],
  [-1, 1],
  [Number.MAX_SAFE_INTEGER, 2_147_483_647],
  [Number.NaN, DEFAULT_PERFORMANCE_STATS_INTERVAL_MS],
])('normalizes interval %s to %s milliseconds', (requested, expected) => {
  render(
    <PerformanceStatsProvider intervalMs={requested}>
      <Fps label="FPS" />
    </PerformanceStatsProvider>,
  )

  expect(sampler).toHaveBeenCalledWith(expected, expect.any(Function))
})

test('requires a provider', () => {
  expect(() => renderHook(usePerformanceStats)).toThrow(
    'usePerformanceStats must be used inside PerformanceStatsProvider',
  )
})

test('renders the server fallback without starting the sampler', () => {
  const html = renderToString(
    <PerformanceStatsProvider>
      <Fps label="FPS" />
    </PerformanceStatsProvider>,
  )

  expect(html).toContain('Pending')
  expect(sampler).not.toHaveBeenCalled()
})
