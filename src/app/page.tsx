import { Button } from '@atoms'

export default function Home() {
  return (
    <main className="flex justify-center px-2 py-10">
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
    </main>
  )
}
