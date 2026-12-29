import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from '@/atoms/components/ui/button'

test('activates the button when clicked', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<Button onClick={onClick}>Save</Button>)

  await user.click(screen.getByRole('button', { name: 'Save' }))

  expect(onClick).toHaveBeenCalledOnce()
})

test('prevents activation when the button is disabled', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  )

  const button = screen.getByRole('button', { name: 'Save' })
  expect(button).toBeDisabled()
  await user.click(button)

  expect(onClick).not.toHaveBeenCalled()
})
