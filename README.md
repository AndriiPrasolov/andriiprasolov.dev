## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Edit the home page in `src/app/page.tsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Live performance stats

Call `usePerformanceStats()` from `@context` in a Client Component to read the latest
timestamped snapshot. The root layout shares one worker across all subscribers.
Set `intervalMs={100}` on `PerformanceStatsProvider` in `src/app/layout.tsx` for a
100 ms update interval. The default is 500 ms.

```tsx
'use client'

import { usePerformanceStats } from '@context'

export const PageFps = () => {
  const stats = usePerformanceStats()

  return <output>{stats?.fps == null ? 'FPS unavailable' : `${stats.fps.toFixed(0)} FPS`}</output>
}
```

The snapshot is `null` before the first update. Its `timestamp` is in Unix
milliseconds. Individual metrics can also be `null` when unavailable. App memory
requires browser support and cross-origin isolation. It is sampled every 30
seconds and has its own `appMemorySampledAt` timestamp. CPU pressure updates on the
browser's schedule.
