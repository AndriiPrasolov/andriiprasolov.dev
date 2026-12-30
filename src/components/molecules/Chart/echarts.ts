import { BarChart } from 'echarts/charts'
import { GridComponent, TitleComponent, TooltipComponent } from 'echarts/components'
import { dispose, getInstanceByDom, init, use as registerModules } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

import type { BarSeriesOption } from 'echarts/charts'
import type {
  GridComponentOption,
  TitleComponentOption,
  TooltipComponentOption,
} from 'echarts/components'
import type { ComposeOption } from 'echarts/core'

registerModules([BarChart, GridComponent, TitleComponent, TooltipComponent, CanvasRenderer])

export type ChartOption = ComposeOption<
  BarSeriesOption | GridComponentOption | TitleComponentOption | TooltipComponentOption
>

// Pass only the core methods used by echarts-for-react so unused exports can be tree-shaken.
export const echarts = { dispose, getInstanceByDom, init }
