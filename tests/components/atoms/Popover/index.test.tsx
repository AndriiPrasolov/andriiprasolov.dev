import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@atoms'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

test('labels the popover, then dismisses it on Escape', async () => {
  const user = userEvent.setup()
  render(
    <Popover>
      <PopoverTrigger render={<Button />}>Details</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Popover title</PopoverTitle>
          <PopoverDescription>Popover description</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>,
  )

  const trigger = screen.getByRole('button', { name: 'Details' })
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await user.click(trigger)

  const dialog = await screen.findByRole('dialog', { name: 'Popover title' })
  expect(dialog).toHaveAccessibleDescription('Popover description')
  expect(trigger).toHaveAttribute('aria-expanded', 'true')

  await user.keyboard('{Escape}')

  await waitFor(() => expect(dialog).not.toBeInTheDocument())
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  expect(trigger).toHaveFocus()
})
