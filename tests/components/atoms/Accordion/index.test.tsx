import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@atoms'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

test('toggles panels using the keyboard and honors the initial value', async () => {
  const user = userEvent.setup()
  render(
    <Accordion defaultValue={['first']}>
      <AccordionItem value="first">
        <AccordionTrigger>First section</AccordionTrigger>
        <AccordionContent>First panel</AccordionContent>
      </AccordionItem>
      <AccordionItem value="second">
        <AccordionTrigger>Second section</AccordionTrigger>
        <AccordionContent>Second panel</AccordionContent>
      </AccordionItem>
    </Accordion>,
  )

  const first = screen.getByRole('button', { name: 'First section', expanded: true })
  const second = screen.getByRole('button', { name: 'Second section', expanded: false })
  expect(screen.getByText('First panel')).toBeVisible()

  first.focus()
  await user.tab()
  await user.keyboard('{Enter}')

  expect(second).toHaveFocus()
  expect(second).toHaveAttribute('aria-expanded', 'true')
  expect(first).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByText('Second panel')).toBeVisible()
  await waitFor(() => expect(screen.queryByText('First panel')).toBeNull())
})
