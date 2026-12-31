'use client'

import { Button } from '@atoms'
import { useTheme } from '@context'
import { useHydrated } from '@hooks'
import { IconMoon, IconSun } from '@tabler/icons-react'

export const ThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useHydrated()
  const isDark = resolvedTheme === 'dark'

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label="Dark mode"
      aria-pressed={hydrated ? isDark : undefined}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <span
        aria-hidden="true"
        className="grid transform-3d motion-safe:transition-transform motion-safe:duration-300 dark:rotate-y-180"
      >
        <span className="col-start-1 row-start-1 backface-hidden">
          <IconSun className="stroke-yellow-500" />
        </span>
        <span className="col-start-1 row-start-1 rotate-y-180 backface-hidden">
          <IconMoon />
        </span>
      </span>
    </Button>
  )
}
