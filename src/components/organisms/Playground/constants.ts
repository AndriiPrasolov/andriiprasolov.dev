import type { Button, PopoverContent } from '@atoms'
import type { ChartOption } from '@constants/types'
import type { ComponentProps } from 'react'

export const buttonExamples = [
  { variant: 'default', label: 'Default' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'outline', label: 'Outline' },
  { variant: 'ghost', label: 'Ghost' },
  { variant: 'destructive', label: 'Destructive' },
  { variant: 'link', label: 'Link' },
] satisfies { variant: NonNullable<ComponentProps<typeof Button>['variant']>; label: string }[]

export const chartExamples = [
  {
    label: 'Monthly visits. January 120, February 180, March 150, April 220.',
    option: {
      title: { text: 'Monthly visits', left: 'center' },
      tooltip: { trigger: 'axis' },
      grid: { top: 48, right: 16, bottom: 36, left: 44 },
      xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr'] },
      yAxis: { type: 'value' },
      series: [{ type: 'bar', name: 'Visits', data: [120, 180, 150, 220] }],
    },
  },
  {
    label: 'Tasks by status. Planned 12, in progress 8, done 20.',
    option: {
      title: { text: 'Tasks by status', left: 'center' },
      tooltip: { trigger: 'axis' },
      grid: { top: 48, right: 24, bottom: 36, left: 84 },
      xAxis: { type: 'value', minInterval: 1 },
      yAxis: { type: 'category', data: ['Planned', 'In progress', 'Done'], inverse: true },
      series: [{ type: 'bar', name: 'Tasks', data: [12, 8, 20] }],
    },
  },
] satisfies { label: string; option: ChartOption }[]

export const popoverExamples = [
  {
    label: 'Align start',
    align: 'start',
    description: 'The popover starts at the leading edge of the button.',
  },
  {
    label: 'Align center',
    align: 'center',
    description: 'The popover is centered below the button.',
  },
  {
    label: 'Align end',
    align: 'end',
    description: 'The popover ends at the trailing edge of the button.',
  },
] satisfies {
  label: string
  align: NonNullable<ComponentProps<typeof PopoverContent>['align']>
  description: string
}[]
