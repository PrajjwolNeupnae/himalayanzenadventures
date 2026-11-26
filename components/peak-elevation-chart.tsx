'use client'

import { Bar, BarChart, CartesianGrid, Cell, LabelList, ReferenceLine, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

const peaks = [
  { peak: 'Everest', elevation: 8848, exact: '8,848 m', fill: '#111111' },
  { peak: 'K2', elevation: 8611, exact: '8,611 m', fill: '#111111' },
  { peak: 'Kangchenjunga', elevation: 8586, exact: '8,586 m', fill: '#111111' },
  { peak: 'Manaslu', elevation: 8163, exact: '8,163 m', fill: '#111111' },
  { peak: 'Lobuche E.', elevation: 6119, exact: '6,119 m', fill: '#4b5563' },
  { peak: 'Tent Peak', elevation: 5663, exact: '5,663 m', fill: '#a3a3a3' },
]

const chartConfig = {
  elevation: { label: 'Summit elevation', color: 'var(--chart-1)' },
} satisfies ChartConfig

export function PeakElevationChart() {
  return (
    <ChartContainer config={chartConfig} className="dir-chart h-[330px] min-h-[280px] w-full aspect-auto" aria-label="Comparative elevation chart for six Himalayan peaks">
      <BarChart accessibilityLayer data={peaks} margin={{ top: 28, right: 20, bottom: 16, left: 6 }}>
        <CartesianGrid vertical={false} stroke="#e5e7eb" strokeDasharray="4 4" />
        <XAxis dataKey="peak" axisLine={false} tickLine={false} tickMargin={10} interval={0} />
        <YAxis domain={[0, 9200]} ticks={[0, 3000, 6000, 8000]} tickFormatter={(value: number) => `${value.toLocaleString()} m`} axisLine={false} tickLine={false} width={62} />
        <ReferenceLine y={8000} stroke="#d62828" strokeDasharray="5 4" label={{ value: '8,000M DEATH ZONE', position: 'insideTopRight', fill: '#d62828', fontSize: 10 }} />
        <ReferenceLine y={6500} stroke="#9ca3af" strokeDasharray="5 4" label={{ value: '6,500M ACCLIMATIZATION', position: 'insideTopRight', fill: '#6b7280', fontSize: 9 }} />
        <Tooltip cursor={{ fill: '#f3f4f6' }} content={<ChartTooltipContent formatter={(_value, _name, item) => <span className="dir-chart-tooltip">{item.payload.exact}</span>} />} />
        <Bar dataKey="elevation" fill="var(--color-elevation)" radius={0} maxBarSize={75}>
          {peaks.map((peak) => <Cell key={peak.peak} fill={peak.fill} />)}
          <LabelList dataKey="exact" position="top" fill="#111111" fontSize={11} fontWeight={700} />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
