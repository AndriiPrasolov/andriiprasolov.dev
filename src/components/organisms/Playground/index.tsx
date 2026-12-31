import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@atoms'
import { Chart } from '@molecules'

import { buttonExamples, chartExamples, popoverExamples } from './constants'

export const Playground = () => (
  <Accordion defaultValue={['playground']}>
    <AccordionItem value="playground">
      <AccordionTrigger>Playground</AccordionTrigger>
      <AccordionContent className="flex flex-col gap-6">
        <section className="flex flex-col gap-3">
          <h3 className="font-semibold">Button variants</h3>
          <div className="flex flex-wrap items-center gap-2">
            {buttonExamples.map(({ variant, label }) => (
              <Button key={variant} variant={variant}>
                {label}
              </Button>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-3">
          <h3 className="font-semibold">Popover examples</h3>
          <div className="flex flex-wrap items-center gap-2">
            {popoverExamples.map(({ label, align, description }) => (
              <Popover key={align}>
                <PopoverTrigger render={<Button variant="outline" />}>{label}</PopoverTrigger>
                <PopoverContent align={align}>
                  <PopoverHeader>
                    <PopoverTitle>{label}</PopoverTitle>
                    <PopoverDescription>{description}</PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            ))}
          </div>
        </section>
        <section className="flex flex-col gap-3">
          <h3 className="font-semibold">Chart examples</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {chartExamples.map(({ label, option }) => (
              <div key={label} className="min-w-0 rounded-lg border bg-background p-2">
                <Chart option={option} role="img" aria-label={label} />
              </div>
            ))}
          </div>
        </section>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
)
