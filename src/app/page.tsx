import Image from 'next/image'
import { Button } from '@atoms'
import { cn } from '@utils/cn'

const ctaClassName =
  'flex h-10 w-fit cursor-pointer items-center justify-center rounded-full border px-4 font-medium transition-all duration-200 ease-[ease]'

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-[#fafafa] font-(family-name:--font-geist-sans) [@media(prefers-color-scheme:dark)]:bg-black">
      <main className="flex w-full max-w-200 flex-1 flex-col items-start justify-between gap-8 bg-white px-15 py-30 [@media(max-width:600px)]:px-6 [@media(max-width:600px)]:py-12 [@media(prefers-color-scheme:dark)]:bg-black">
        <Image
          className="[@media(prefers-color-scheme:dark)]:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
        />
        <div className="flex flex-col items-start gap-6 text-left [@media(max-width:600px)]:gap-4">
          <h1 className="max-w-[320px] text-[40px]/[48px] font-semibold tracking-[-2.4px] text-balance text-black [@media(max-width:600px)]:text-[32px]/[40px] [@media(max-width:600px)]:tracking-[-1.92px] [@media(prefers-color-scheme:dark)]:text-[#ededed]">
            To get started, edit the{' '}
            <code className="rounded-[6px] bg-[color-mix(in_srgb,currentColor_8%,transparent)] px-[0.4em] py-[0.1em] font-(family-name:--font-geist-mono) text-[0.9em]">
              page.tsx
            </code>{' '}
            file.
          </h1>
          <p className="max-w-110 text-lg/8 text-balance text-[#666] [@media(prefers-color-scheme:dark)]:text-[#999]">
            Looking for a starting point or more instructions? Head over to{' '}
            <a
              className="font-medium text-black [@media(prefers-color-scheme:dark)]:text-[#ededed]"
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Templates
            </a>{' '}
            or the{' '}
            <a
              className="font-medium text-black [@media(prefers-color-scheme:dark)]:text-[#ededed]"
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a>{' '}
            center.
          </p>
        </div>
        <section
          aria-labelledby="button-variants"
          className="flex w-full flex-col gap-3 rounded-lg border bg-background p-4 text-foreground"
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
        <div className="flex w-full max-w-110 gap-4 text-[14px]">
          <a
            className={cn(
              ctaClassName,
              'gap-2 border-transparent bg-black text-[#fafafa] pointer-fine:hover:bg-[#383838] [@media(prefers-color-scheme:dark)]:bg-[#ededed] [@media(prefers-color-scheme:dark)]:text-black [@media(prefers-color-scheme:dark)]:pointer-fine:hover:bg-[#ccc]',
            )}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="[@media(prefers-color-scheme:dark)]:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={14}
            />
            Deploy Now
          </a>
          <a
            className={cn(
              ctaClassName,
              'border-[#ebebeb] pointer-fine:hover:border-transparent pointer-fine:hover:bg-[#f2f2f2] [@media(prefers-color-scheme:dark)]:border-[#1a1a1a] [@media(prefers-color-scheme:dark)]:pointer-fine:hover:border-transparent [@media(prefers-color-scheme:dark)]:pointer-fine:hover:bg-[#1a1a1a]',
            )}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  )
}
