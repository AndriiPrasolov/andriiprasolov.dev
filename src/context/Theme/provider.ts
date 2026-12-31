'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { createElement } from 'react'
import type { ReactNode } from 'react'

export const ThemeProvider = ({ children }: { children: ReactNode }) =>
  createElement(
    NextThemesProvider,
    { attribute: 'class', defaultTheme: 'system', enableSystem: true },
    children,
  )
