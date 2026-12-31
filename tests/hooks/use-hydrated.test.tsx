import { useHydrated } from '@hooks'
import { render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { expect, test } from 'vitest'

const HydrationStatus = () => <span>{useHydrated() ? 'Ready' : 'Pending'}</span>

test('uses the server fallback and reports readiness on the client', async () => {
  const container = document.createElement('div')
  document.body.append(container)
  container.innerHTML = renderToString(<HydrationStatus />)
  expect(container).toHaveTextContent('Pending')

  const { unmount } = render(<HydrationStatus />, { container, hydrate: true })
  try {
    expect(await screen.findByText('Ready')).toBeVisible()
  } finally {
    unmount()
    container.remove()
  }
})
