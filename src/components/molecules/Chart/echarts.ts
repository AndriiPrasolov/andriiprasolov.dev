import { BarChart } from 'echarts/charts'
import { GridComponent, TitleComponent, TooltipComponent } from 'echarts/components'
import { dispose, getInstanceByDom, init, use as registerModules } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

registerModules([BarChart, GridComponent, TitleComponent, TooltipComponent, CanvasRenderer])

// Pass only the core methods used by echarts-for-react so unused exports can be tree-shaken.
export const echarts = { dispose, getInstanceByDom, init }
