import { PerformanceStatsPopover, ThemeSwitch } from './components'

export const Header = () => {
  return (
    <header className="mx-auto flex w-full max-w-200 items-center justify-between px-2 py-3">
      <PerformanceStatsPopover />
      <ThemeSwitch />
    </header>
  )
}
