'use client'

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { cn } from 'cn'

export const Accordion = ({ className, ...props }: AccordionPrimitive.Root.Props) => (
  <AccordionPrimitive.Root
    data-slot="accordion"
    className={cn('flex w-full flex-col overflow-hidden rounded-2xl border', className)}
    {...props}
  />
)

export { AccordionContent, AccordionItem, AccordionTrigger } from './components'
