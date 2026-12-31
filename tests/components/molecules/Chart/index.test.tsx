import { useTheme } from '@context'
import { Chart } from '@molecules'
import { render } from '@testing-library/react'
import type { EChartsReactProps } from 'echarts-for-react'
import { expect, test, vi } from 'vitest'

const renderChart = vi.hoisted(() => vi.fn<(props: EChartsReactProps) => null>(() => null))

vi.mock('echarts-for-react/lib/core', () => ({ default: renderChart }))
vi.mock('@context', () => ({ useTheme: vi.fn() }))

test('forwards chart data and resolves default and explicit options', () => {
  const theme = vi.mocked(useTheme)
  theme.mockReturnValue({ resolvedTheme: 'dark', themes: ['dark'], setTheme: vi.fn() })
  const option = { title: { text: 'Visits' } }
  const { rerender } = render(<Chart option={option} />)

  expect(renderChart.mock.lastCall?.[0]).toMatchObject({
    option,
    theme: 'dark',
    lazyUpdate: true,
    notMerge: true,
    echarts: {
      dispose: expect.any(Function),
      getInstanceByDom: expect.any(Function),
      init: expect.any(Function),
    },
  })

  theme.mockReturnValue({ resolvedTheme: 'light', themes: ['light'], setTheme: vi.fn() })
  rerender(<Chart option={option} />)
  expect(renderChart.mock.lastCall?.[0].theme).toBeUndefined()

  rerender(<Chart option={option} theme="custom" lazyUpdate={false} notMerge={false} />)
  expect(renderChart.mock.lastCall?.[0]).toMatchObject({
    theme: 'custom',
    lazyUpdate: false,
    notMerge: false,
  })
})
