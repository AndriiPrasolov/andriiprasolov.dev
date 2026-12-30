import { Button } from '@atoms'
import { Chart } from '@molecules'
import type { ComponentProps } from 'react'

const chartExamples = [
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
] satisfies { label: string; option: ComponentProps<typeof Chart>['option'] }[]

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-200 flex-col gap-6 px-2 py-10">
      <section
        aria-labelledby="button-variants"
        className="flex max-w-200 flex-col gap-3 rounded-lg border bg-background p-4 text-foreground"
      >
        <h2 id="button-variants" className="text-sm font-semibold">
          Button variants
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </section>
      <section aria-labelledby="chart-examples" className="flex flex-col gap-3">
        <h2 id="chart-examples" className="text-sm font-semibold">
          Chart examples
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {chartExamples.map(({ label, option }) => (
            <div key={label} className="min-w-0 rounded-lg border bg-background p-2">
              <Chart option={option} role="img" aria-label={label} />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
