'use client'

import ReactEChartsCore from 'echarts-for-react/lib/core'

import type { EChartsReactProps } from 'echarts-for-react'

import { echarts } from './echarts'
import type { ChartOption } from './echarts'

type ChartProps = Omit<EChartsReactProps, 'echarts' | 'option' | 'opts'> & {
  option: ChartOption
  opts?: Omit<NonNullable<EChartsReactProps['opts']>, 'renderer'> & {
    renderer?: 'canvas'
  }
}

export const Chart = ({ notMerge = true, lazyUpdate = true, ...props }: ChartProps) => (
  <ReactEChartsCore {...props} echarts={echarts} notMerge={notMerge} lazyUpdate={lazyUpdate} />
)
