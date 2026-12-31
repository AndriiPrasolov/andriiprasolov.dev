'use client'

import ReactEChartsCore from 'echarts-for-react/lib/core'
import { useTheme } from '@context'

import type { ChartOption } from '@constants/types'
import type { EChartsReactProps } from 'echarts-for-react'

import { echarts } from './echarts'

type ChartProps = Omit<EChartsReactProps, 'echarts' | 'option' | 'opts'> & {
  option: ChartOption
  opts?: Omit<NonNullable<EChartsReactProps['opts']>, 'renderer'> & {
    renderer?: 'canvas'
  }
}

export const Chart = ({ notMerge = true, lazyUpdate = true, theme, ...props }: ChartProps) => {
  const { resolvedTheme } = useTheme()
  const chartTheme = theme ?? (resolvedTheme === 'dark' ? 'dark' : undefined)

  return (
    <ReactEChartsCore
      {...props}
      echarts={echarts}
      theme={chartTheme}
      notMerge={notMerge}
      lazyUpdate={lazyUpdate}
    />
  )
}
