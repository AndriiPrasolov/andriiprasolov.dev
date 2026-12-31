import { PerformanceStatsProvider, ThemeProvider } from '@context'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { performanceStats } from '@workers'
import { renderToString } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'

import { Header } from '../../../../src/app/_components'
import { statsSnapshot } from '../../../fixtures/performance-stats'

vi.mock('@workers', () => ({ performanceStats: vi.fn() }))

const sampler = vi.mocked(performanceStats)

afterEach(() => {
  sampler.mockReset()
  localStorage.clear()
  document.documentElement.classList.remove('dark', 'light')
  document.documentElement.style.removeProperty('color-scheme')
  vi.unstubAllGlobals()
})

const renderHeader = () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false, addListener: vi.fn(), removeListener: vi.fn() })),
  )

  return render(
    <ThemeProvider>
      <PerformanceStatsProvider>
        <Header />
      </PerformanceStatsProvider>
    </ThemeProvider>,
  )
}

test('omits the theme switch pressed state during server rendering', () => {
  const html = renderToString(
    <ThemeProvider>
      <Header />
    </ThemeProvider>,
  )

  expect(html).toContain('aria-label="Dark mode"')
  expect(html).not.toContain('aria-pressed')
})

test('switches between dark and light themes from the header', async () => {
  const user = userEvent.setup()
  localStorage.setItem('theme', 'light')
  renderHeader()

  const header = screen.getByRole('banner')
  const themeSwitch = within(header).getByRole('button', { name: 'Dark mode' })
  expect(themeSwitch).toHaveAttribute('aria-pressed', 'false')

  await user.click(themeSwitch)
  expect(themeSwitch).toHaveAttribute('aria-pressed', 'true')
  expect(document.documentElement).toHaveClass('dark')
  expect(localStorage.getItem('theme')).toBe('dark')

  await user.click(themeSwitch)
  expect(themeSwitch).toHaveAttribute('aria-pressed', 'false')
  expect(document.documentElement).toHaveClass('light')
})

test('formats snapshots and samples only while the stats popover is open', async () => {
  const user = userEvent.setup()
  const stop = vi.fn()
  sampler.mockReturnValue(stop)
  renderHeader()

  const trigger = screen.getByRole('button', { name: 'Performance stats' })
  expect(sampler).not.toHaveBeenCalled()

  await user.click(trigger)

  const popover = within(await screen.findByRole('dialog', { name: 'Performance stats' }))
  expect(sampler).toHaveBeenCalledOnce()
  expect(popover.getAllByText('Unavailable')).toHaveLength(7)

  act(() => sampler.mock.calls[0][1](statsSnapshot))
  expect(popover.getByText('60 FPS')).toBeVisible()
  expect(popover.getByText('16.8 ms')).toBeVisible()
  expect(popover.getByText('2.0 MiB')).toBeVisible()
  expect(popover.getByText('8.0 GiB')).toBeVisible()
  expect(popover.getByText('8')).toBeVisible()
  expect(popover.getByText('fair')).toBeVisible()
  expect(popover.getByText('Unavailable')).toBeVisible()

  act(() => sampler.mock.calls[0][1]({ ...statsSnapshot, appMemoryBytes: 3 * 1024 ** 2 }))
  expect(popover.getByText('3.0 MiB')).toBeVisible()

  await user.keyboard('{Escape}')
  await waitFor(() => expect(stop).toHaveBeenCalledOnce())
  expect(popover.queryByText('60 FPS')).toBeNull()

  await user.click(trigger)
  const reopened = within(await screen.findByRole('dialog', { name: 'Performance stats' }))
  expect(sampler).toHaveBeenCalledTimes(2)
  expect(reopened.getAllByText('Unavailable')).toHaveLength(7)
})
