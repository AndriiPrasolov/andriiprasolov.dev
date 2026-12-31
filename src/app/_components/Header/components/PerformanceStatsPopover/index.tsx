'use client'

import { Button, Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@atoms'
import { IconActivity } from '@tabler/icons-react'
import { useState } from 'react'

import { StatsReadings } from './StatsReadings'

export const PerformanceStatsPopover = () => {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label="Performance stats"
        render={<Button variant="outline" size="icon-lg" />}
      >
        <IconActivity aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent align="start" className="data-closed:invisible">
        <PopoverTitle>Performance stats</PopoverTitle>
        {open && <StatsReadings />}
      </PopoverContent>
    </Popover>
  )
}
